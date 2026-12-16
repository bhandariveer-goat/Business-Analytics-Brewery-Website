import { Crest } from "@/components/brand/Crest";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/layout";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container narrow className="text-center">
        <Crest className="mx-auto size-28" title="" />
        <h1 className="mt-8 text-[2.4rem]">That page washed out with the tide</h1>
        <p className="mt-3 text-harbor">The link may be old, or the beer may be out of season.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to the home page</ButtonLink>
          <ButtonLink href="/beers" variant="secondary">
            See our beers
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
