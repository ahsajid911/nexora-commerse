import { Product } from "../products/models/Product.js";
import { Order } from "../orders/models/Order.js";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface AssistantResponse {
  answer: string;
  confidence: "high" | "medium" | "low";
  sources?: string[];
}

async function searchProducts(query: string): Promise<string> {
  const keywords = query.toLowerCase().split(/\s+/).filter((w) => w.length > 2);

  const products = await Product.find({
    isActive: true,
    $or: [
      { name: { $regex: keywords.join("|"), $options: "i" } },
      { description: { $regex: keywords.join("|"), $options: "i" } },
      { material: { $regex: keywords.join("|"), $options: "i" } },
    ],
  })
    .limit(5)
    .lean();

  if (products.length === 0) return "";

  return products
    .map(
      (p) =>
        `- ${p.name}: £${(p.pricePence / 100).toFixed(2)}, ${p.material ?? "N/A material"}, ` +
        `dims: ${p.dimensions?.widthCm ?? "N/A"}×${p.dimensions?.heightCm ?? "N/A"}×${p.dimensions?.depthCm ?? "N/A"}cm, ` +
        `lead time: ${p.leadTimeDays} days`,
    )
    .join("\n");
}

async function lookupOrder(orderId: string, email: string): Promise<string> {
  const order = await Order.findOne({
    _id: orderId,
    "shippingAddress.name": { $regex: email, $options: "i" },
  }).lean();

  if (!order) {
    return "No order found matching those details.";
  }

  const items = order.items.map((i) => `${i.name} × ${i.quantity}`).join(", ");
  return (
    `Order #${order._id.toString().slice(-8).toUpperCase()}: ` +
    `Status: ${order.status}, Total: £${(order.totalPence / 100).toFixed(2)}, ` +
    `Items: ${items}`
  );
}

function classifyIntent(message: string): "product_search" | "order_lookup" | "general" {
  const lower = message.toLowerCase();

  if (lower.includes("order") && (lower.includes("status") || lower.includes("where") || lower.includes("track"))) {
    return "order_lookup";
  }

  const productKeywords = ["sofa", "chair", "table", "bed", "desk", "shelf", "wardrobe", "find", "looking for", "recommend", "suggest"];
  if (productKeywords.some((kw) => lower.includes(kw))) {
    return "product_search";
  }

  return "general";
}

function assessConfidence(answer: string, sources: string[]): "high" | "medium" | "low" {
  if (sources.length === 0) return "low";
  if (answer.includes("I don't know") || answer.includes("not sure") || answer.includes("contact support")) return "low";
  if (sources.length >= 2) return "high";
  return "medium";
}

export async function handleChat(
  messages: ChatMessage[],
): Promise<AssistantResponse> {
  const lastMessage = messages[messages.length - 1];
  if (!lastMessage || lastMessage.role !== "user") {
    return { answer: "How can I help you today?", confidence: "high" };
  }

  const intent = classifyIntent(lastMessage.content);
  const sources: string[] = [];

  let context = "";

  if (intent === "product_search") {
    const productContext = await searchProducts(lastMessage.content);
    if (productContext) {
      context = `Available products:\n${productContext}`;
      sources.push("product_catalogue");
    }
  } else if (intent === "order_lookup") {
    const orderMatch = lastMessage.content.match(/#?([A-Fa-f0-9]{24})/);
    if (orderMatch?.[1]) {
      const orderContext = await lookupOrder(orderMatch[1], lastMessage.content);
      context = orderContext;
      sources.push("order_system");
    }
  }

  // For now, generate a simple response based on context
  // In production, this would call an LLM API with the system prompt and conversation context
  let answer: string;

  if (intent === "product_search" && context) {
    const productLines = context.split("\n").filter((l) => l.startsWith("- "));
    if (productLines.length > 0) {
      answer = `I found ${productLines.length} product${productLines.length > 1 ? "s" : ""} that might interest you:\n\n${productLines.join("\n")}\n\nWould you like more details on any of these?`;
    } else {
      answer = "I couldn't find any products matching your search. Could you try different keywords, or would you like me to suggest something from our collection?";
    }
  } else if (intent === "order_lookup") {
    answer = context.startsWith("Order #")
      ? `Here's your order information:\n\n${context}\n\nIs there anything else you'd like to know?`
      : "I couldn't find an order matching those details. Please check your order number and email, or contact our support team for assistance.";
  } else {
    answer = "I'm Nexora's shopping assistant. I can help you find furniture, check order status, or answer questions about our products. What are you looking for?";
  }

  const confidence = assessConfidence(answer, sources);

  return { answer, confidence, sources };
}
