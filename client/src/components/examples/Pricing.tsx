import Pricing from "../landing/Pricing";

export default function PricingExample() {
  return (
    <Pricing
      onPreOrder={(tier, code) => console.log(`Pre-order: ${tier}`, code)}
      slapCodesRemaining={47}
      spotsRemaining={50}
    />
  );
}
