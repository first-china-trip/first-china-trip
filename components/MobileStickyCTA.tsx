import { CTAButton, WhatsAppButton } from "@/components/CTAButton";

export function MobileStickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-cream/95 p-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <CTAButton className="min-h-12 px-4">Plan My Trip</CTAButton>
        <WhatsAppButton className="min-h-12 px-4" />
      </div>
    </div>
  );
}
