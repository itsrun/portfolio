import PubViews from "../ui/pub-views";
import PublicationCards from "../ui/publication-cards";
import { ArchiveList, FeaturedList } from "../ui/publication-list";

export default function Publications() {
  return (
    // tabIndex lets the "Skip to publications" link move focus here.
    <section
      id="publications"
      aria-labelledby="publications-title"
      tabIndex={-1}
      className="min-w-0 focus-visible:outline-1 focus-visible:outline-offset-[5px] focus-visible:outline-ink"
    >
      <PubViews
        cards={<PublicationCards />}
        list={<FeaturedList />}
        all={<ArchiveList />}
      />
    </section>
  );
}
