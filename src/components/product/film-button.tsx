import { EnquiryButton } from "@/components/enquiry/enquiry-button";
import { DialogButton } from "@/components/ui/dialog-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Icon } from "@/components/ui/icon";
import { TextLink } from "@/components/ui/text-link";
import { routes } from "@/lib/routes";

/** Opens the drilling film. The video downloads only when it is played. */
export function FilmButton({ code, context, className }: { code: string; context: string; className?: string }) {
  return (
    <DialogButton
      title="Process film"
      size="xl"
      className={className}
      label={
        <>
          <Icon name="play" className="size-4" /> Process film
        </>
      }
    >
      <div className="grid gap-6 p-5 md:grid-cols-2 md:items-center">
        <video
          controls
          playsInline
          preload="none"
          poster="/images/home/thumb-vertical-turning.jpg"
          src="/videos/u-drilling.mp4"
          aria-label="Silent process film of a U-drill on a vertical turn mill"
          className="max-h-[65dvh] w-full bg-black"
        />
        <div>
          <Eyebrow>Vertical turn milling · 11 s</Eyebrow>
          <h3 className="mt-2 text-heading font-bold">Ø40 mm U-drilling</h3>
          <p className="my-3 text-body">
            Watch the drill feed into the workpiece, retract and return. This silent film shows the process on a Sahil
            vertical turn mill. The exact machine model is unconfirmed.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <EnquiryButton
              kind="engineering"
              variant="primary"
              label="Request a demonstration"
              context={context}
              message={`Please arrange a demonstration for ${code}.\nWorkpiece and material: \nOperation to demonstrate: `}
            />
            <TextLink href={routes.machiningFilm}>Read the machining notes</TextLink>
          </div>
        </div>
      </div>
    </DialogButton>
  );
}
