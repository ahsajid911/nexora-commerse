import type { Request, Response } from "express";

import { Order } from "../orders/models/Order.js";

export async function handleAdminListOrders(req: Request, res: Response): Promise<void> {
  const page = Number(req.query["page"]) || 1;
  const limit = Math.min(Number(req.query["limit"]) || 20, 100);
  const skip = (page - 1) * limit;
  const status = req.query["status"] as string | undefined;

  const filter: Record<string, string> = {};
  if (status) {
    filter["status"] = status;
  }

  const [data, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Order.countDocuments(filter),
  ]);

  res.json({
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

export async function handleAdminGetOrder(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Order ID required" });
    return;
  }

  const order = await Order.findById(id).lean();
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  res.json(order);
}

export async function handleAdminUpdateOrderStatus(req: Request, res: Response): Promise<void> {
  const id = req.params["id"];
  const { status } = req.body;

  if (!id || Array.isArray(id)) {
    res.status(400).json({ error: "Order ID required" });
    return;
  }

  if (!status || !["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"].includes(status)) {
    res.status(400).json({ error: "Valid status required" });
    return;
  }

  const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }

  res.json(order);
}

export async function handleAdminGetOrderStats(_req: Request, res: Response): Promise<void> {
  const [totalOrders, pendingOrders, totalRevenue] = await Promise.all([
    Order.countDocuments(),
    Order.countDocuments({ status: "pending" }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (Order as any).aggregate([
      { $group: { _id: null, total: { $sum: "$totalPence" } } },
    ]),
  ]);

  const revenue = totalRevenue.length > 0 ? totalRevenue[0].total : 0;

  res.json({
    totalOrders,
    pendingOrders,
    totalRevenue: revenue,
  });
}
