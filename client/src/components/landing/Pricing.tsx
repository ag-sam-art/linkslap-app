import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Check, Sparkles, Clock, Users } from "lucide-react";
import { motion } from "framer-motion";

interface PricingProps {
  onPreOrder?: (tier: string, code?: string) => void;
  slapCodesRemaining?: number;
  spotsRemaining?: number;
}

const tiers = [
  {
    id: "slap",
    name: "Early Bird",
    price: "$1,197",
    originalPrice: "$1,997",
    discount: "40% OFF",
    description: "First 100 with code SLAP",
    features: [
      "Unlimited AI Agents",
      "Priority Support",
      "Early Access",
      "Lifetime Updates",
      "Custom Integrations",
      "API Access"
    ],
    highlighted: true,
    requiresCode: true
  },
  {
    id: "preorder",
    name: "Pre-Order",
    price: "$1,497",
    originalPrice: "$1,997",
    discount: "25% OFF",
    description: "Standard pre-order pricing",
    features: [
      "Unlimited AI Agents",
      "Priority Support",
      "Early Access",
      "Lifetime Updates",
      "Custom Integrations",
      "API Access"
    ],
    highlighted: false,
    requiresCode: false
  },
  {
    id: "launch",
    name: "Launch Price",
    price: "$1,997",
    originalPrice: null,
    discount: null,
    description: "Limited to 50 spots",
    features: [
      "Unlimited AI Agents",
      "Standard Support",
      "Full Access",
      "Lifetime Updates",
      "Custom Integrations",
      "API Access"
    ],
    highlighted: false,
    requiresCode: false
  }
];

export default function Pricing({ 
  onPreOrder, 
  slapCodesRemaining = 47, 
  spotsRemaining = 50 
}: PricingProps) {
  const [discountCode, setDiscountCode] = useState("");
  const [codeError, setCodeError] = useState("");

  const handlePreOrder = (tierId: string) => {
    if (tierId === "slap") {
      if (discountCode.toUpperCase() !== "SLAP") {
        setCodeError("Invalid code. Enter SLAP to unlock this price.");
        return;
      }
      setCodeError("");
    }
    onPreOrder?.(tierId, tierId === "slap" ? discountCode : undefined);
    console.log(`Pre-order submitted for ${tierId}`);
  };

  return (
    <section className="relative py-24 bg-black" id="pricing">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Badge variant="outline" className="mb-4 border-white/20 text-white/80">
            <Sparkles className="h-3 w-3 mr-1" />
            Limited Time Offer
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Exclusive Pre-Order Pricing
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Lock in your spot and save up to 40% before the official launch on September 6th.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5">
            <Clock className="h-4 w-4 text-white/60" />
            <span className="text-sm text-white/60">Launch: September 6th</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5">
            <Sparkles className="h-4 w-4 text-white/60" />
            <span className="text-sm text-white/60">{slapCodesRemaining} SLAP codes left</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5">
            <Users className="h-4 w-4 text-white/60" />
            <span className="text-sm text-white/60">{spotsRemaining} launch spots remaining</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-lg border p-6 ${
                tier.highlighted
                  ? "border-white/30 bg-white/[0.05]"
                  : "border-white/10 bg-white/[0.02]"
              }`}
              data-testid={`card-pricing-${tier.id}`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-white text-black hover:bg-white">
                    Most Popular
                  </Badge>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">{tier.name}</h3>
                <p className="text-sm text-white/50 mb-4">{tier.description}</p>
                
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  {tier.originalPrice && (
                    <span className="text-lg text-white/40 line-through">{tier.originalPrice}</span>
                  )}
                </div>
                
                {tier.discount && (
                  <Badge variant="outline" className="mt-2 border-green-500/50 text-green-400">
                    {tier.discount}
                  </Badge>
                )}
              </div>

              <ul className="space-y-3 mb-6">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-white/70">
                    <Check className="h-4 w-4 text-white/50 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {tier.requiresCode && (
                <div className="mb-4">
                  <Input
                    type="text"
                    placeholder="Enter code SLAP"
                    value={discountCode}
                    onChange={(e) => {
                      setDiscountCode(e.target.value);
                      setCodeError("");
                    }}
                    className="bg-white/5 border-white/20 text-white placeholder:text-white/40"
                    data-testid="input-discount-code"
                  />
                  {codeError && (
                    <p className="text-xs text-red-400 mt-1">{codeError}</p>
                  )}
                </div>
              )}

              <Button
                onClick={() => handlePreOrder(tier.id)}
                className={`w-full ${
                  tier.highlighted
                    ? "bg-white text-black hover:bg-white/90 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                    : "bg-white/10 text-white hover:bg-white/20"
                } transition-all duration-300`}
                data-testid={`button-preorder-${tier.id}`}
              >
                Pre-Order Now
              </Button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-white/40 text-sm mt-8"
        >
          Once pre-order ends, registration closes. Only 50 spots available at launch.
        </motion.p>
      </div>
    </section>
  );
}
