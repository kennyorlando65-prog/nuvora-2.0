import type { Metadata } from "next";
import Link from "next/link";

import { Card, PageHeader } from "@/components/app/ui";
import { requireUser } from "@/lib/app/session";

export const metadata: Metadata = { title: "Checkout" };

/**
 * Checkout.
 *
 * WHY THIS IS NOT A BASKET PAGE. NUVORA has no basket and no wallet: an order is one
 * product and a quantity, paid for on its own. So there is nothing to accumulate here and
 * nothing to hold between visits. The buy control lives on the product page, where the
 * price and the quantity are both visible, and this page explains that flow rather than
 * pretending to be a cart.
 *
 * It exists as a real route because the payment gateway returns buyers to a checkout-ish
 * address in some flows, and a 404 at that moment is the worst possible time to show one.
 */
export default async function CheckoutPage() {
  await requireUser("/checkout");

  return (
    <>
      <PageHeader
        label="Checkout"
        title="One order, one payment"
        description="NUVORA has no basket and no balance. You choose a product, pay for that order, and it is delivered."
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] lg:items-start">
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Choose a product",
                body: "Open the store and pick what you need. The price shown is the price you pay.",
              },
              {
                step: "02",
                title: "Pay the gateway",
                body: "You are taken to the payment gateway. NUVORA never sees or stores your card details.",
              },
              {
                step: "03",
                title: "Get it delivered",
                body: "Once the gateway confirms payment, the supplier issues your code and it appears on your order.",
              },
            ].map((item) => (
              <article key={item.step} className="nuvora-card flex flex-col gap-2 p-5">
                <span className="font-mono text-xs tracking-widest text-accent">{item.step}</span>
                <h2 className="nuvora-h4">{item.title}</h2>
                <p className="nuvora-small">{item.body}</p>
              </article>
            ))}
          </div>

          <Card title="Start an order">
            <p className="nuvora-small">
              Pick a product from the store to begin. If you have already paid and are looking
              for your delivery codes, they are on the order itself.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link href="/store" className="nuvora-btn nuvora-btn-primary">
                Go to the store
              </Link>
              <Link href="/orders" className="nuvora-btn nuvora-btn-secondary">
                View my orders
              </Link>
            </div>
          </Card>
        </div>

        {/* The summary column. A checkout with nothing on the right reads as an
            unfinished page; this states the three facts a buyer needs before
            paying - what is charged, who takes it, and what is held afterwards. */}
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <Card title="What happens when you pay">
            <dl className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3 border-b border-line-soft pb-3">
                <dt className="nuvora-caption">Charged</dt>
                <dd className="text-right text-sm text-ink">The order total, once</dd>
              </div>
              <div className="flex items-start justify-between gap-3 border-b border-line-soft pb-3">
                <dt className="nuvora-caption">Paid to</dt>
                <dd className="text-right text-sm text-ink">The payment gateway</dd>
              </div>
              <div className="flex items-start justify-between gap-3 border-b border-line-soft pb-3">
                <dt className="nuvora-caption">Held by NUVORA</dt>
                <dd className="text-right text-sm text-ink">Nothing</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="nuvora-caption">Card details</dt>
                <dd className="text-right text-sm text-ink">Never seen or stored</dd>
              </div>
            </dl>
          </Card>
        </aside>
      </div>

      <p className="nuvora-caption">
        If a payment was taken but no order appears, do not pay again. Contact support with the
        email address you used and the approximate time, and the order can be found from that.
      </p>
    </>
  );
}
