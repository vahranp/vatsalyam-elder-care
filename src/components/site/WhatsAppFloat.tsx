import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/917671916569"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-card transition-transform hover:scale-110"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-secondary/40" />
      <MessageCircle className="relative h-7 w-7" />
    </a>
  );
}
