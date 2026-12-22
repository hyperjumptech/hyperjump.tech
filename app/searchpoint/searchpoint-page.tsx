import {
  CurrentYear,
  FeatureImage,
  Lightbox,
  ThemeToggle
} from "./searchpoint-client";
import "./searchpoint.css";

const IMAGE_BASE = "/images/searchpoint";

const IMAGES = {
  unifiedSearch: `${IMAGE_BASE}/unified-search.webp`,
  citedAnswer: `${IMAGE_BASE}/cited-answer.webp`,
  related: `${IMAGE_BASE}/related.webp`,
  autoOrg: `${IMAGE_BASE}/auto-organization.webp`,
  manualOrg: `${IMAGE_BASE}/manual-organization.webp`,
  connects: `${IMAGE_BASE}/connectors.webp`,
  noWarehouse: `${IMAGE_BASE}/no-warehouse.webp`,
  permissions: `${IMAGE_BASE}/permissions.webp`,
  onPrem: `${IMAGE_BASE}/on-prem.webp`
} as const;

const INQUIRY_MAILTO_HREF = `mailto:solution@hyperjump.tech?subject=${encodeURIComponent(
  "SearchPoint Inquiry"
)}&body=${encodeURIComponent(
  "Hi, I'm interested in SearchPoint and would like to see the demo.\n\nName:\nCompany:\nPhone:\nPrefered date time:"
)}`;

export function SearchpointPage() {
  return (
    <div className="searchpoint-root">
      <Lightbox>
        <header className="sp-header">
          <div className="sp-nav-inner">
            <a className="sp-logo" href="#top">
              <span className="sp-logo-mark" aria-hidden="true" />
              SearchPoint
            </a>
            <div className="sp-nav-actions">
              <ThemeToggle />
              <a className="sp-btn sp-btn-primary" href={INQUIRY_MAILTO_HREF}>
                Contact
              </a>
            </div>
          </div>
        </header>

        <main id="top">
          <section className="sp-hero">
            <div className="sp-wrap">
              <h1>Unified search for your files and Microsoft 365.</h1>
              <p className="sp-hero-lead">
                Stop jumping between File Explorer, browser tabs, and SharePoint
                to find the same document. SearchPoint searches local folders,
                OneDrive, and site libraries in one place.
              </p>
              <p>
                <a className="sp-btn sp-btn-primary" href={INQUIRY_MAILTO_HREF}>
                  Request a demo
                </a>
              </p>
              <p className="sp-hero-note">
                Related files, Q&amp;A with citations, email and chat: same bar,
                when your connectors are on.
              </p>
            </div>
          </section>

          <section className="sp-section sp-feature-intro" id="features">
            <div className="sp-wrap">
              <h2>More than a search box</h2>
              <p className="sp-section-kicker">
                One query surface for content that usually sits in different
                apps.
              </p>
            </div>
          </section>

          <section className="sp-feature-section" id="feature-unified">
            <div className="sp-wrap-wide">
              <div className="sp-feature-split sp-feature-split--reverse">
                <div className="sp-feature-copy">
                  <h3>Search across PCs and cloud</h3>
                  <p>
                    One search across local folders, OneDrive, SharePoint,
                    and—when you connect them—mail and messaging, instead of
                    hopping between File Explorer, browser tabs, and Outlook for
                    the same answer.
                  </p>
                  <p>
                    Find the files you need quickly with filters such as type,
                    author or sender, source (which library or account), date
                    range, and other facets so you can land on the exact item
                    fast.
                  </p>
                </div>
                <figure className="sp-feature-visual">
                  <FeatureImage
                    src={IMAGES.unifiedSearch}
                    alt="SearchPoint showing unified results across local and Microsoft 365 sources."
                    width={1368}
                    height={736}
                  />
                </figure>
              </div>
            </div>
          </section>

          <section className="sp-feature-section" id="feature-related">
            <div className="sp-wrap-wide">
              <div className="sp-feature-split">
                <div className="sp-feature-copy">
                  <h3>Related context next to the hit</h3>
                  <p>
                    Related files surface next to each hit so you see how they
                    connect—same case or topic, and what else is worth opening
                    for context.
                  </p>
                </div>
                <figure className="sp-feature-visual">
                  <FeatureImage
                    src={IMAGES.related}
                    alt="SearchPoint results with file details and a related files column for the selected item."
                    width={1408}
                    height={768}
                  />
                </figure>
              </div>
            </div>
          </section>

          <section className="sp-feature-section" id="feature-organization">
            <div className="sp-wrap-wide">
              <div className="sp-feature-split sp-feature-split--reverse">
                <div className="sp-feature-copy">
                  <h3>Automatic organization</h3>
                  <p>
                    SearchPoint automatically groups files, notes, and messages
                    into the work you are <strong>RUNNING</strong> right now,
                    the <strong>AREAS</strong> you own and responsible for
                    (marketing department, engineering team, etc),{" "}
                    <strong>MATERIAL</strong> that is useful, you find
                    interesting, and worth keeping on hand, and an{" "}
                    <strong>ARCHIVE</strong> lane for what is no longer
                    relevant.
                  </p>
                </div>
                <figure className="sp-feature-visual">
                  <FeatureImage
                    src={IMAGES.autoOrg}
                    alt="SearchPoint board with Running, Areas, Material, and Archive columns grouping work across sources."
                    width={1408}
                    height={768}
                  />
                </figure>
              </div>
            </div>
          </section>

          <section
            className="sp-feature-section"
            id="feature-manual-organization">
            <div className="sp-wrap-wide">
              <div className="sp-feature-split">
                <div className="sp-feature-copy">
                  <h3>Manual organization</h3>
                  <p>
                    SearchPoint also lets you curate what matters: bookmark or
                    favorite files, rename them yourself or with AI assistance,
                    add notes, adjust permissions, assign items to projects, and
                    keep your own structure on top of automatic grouping.
                  </p>
                </div>
                <figure className="sp-feature-visual">
                  <FeatureImage
                    src={IMAGES.manualOrg}
                    alt="SearchPoint manual organization panel with rename, notes, permissions, projects, and custom tags."
                    width={1408}
                    height={768}
                  />
                </figure>
              </div>
            </div>
          </section>

          <section className="sp-section" id="sources">
            <div className="sp-wrap sp-wrap-wide">
              <h2>Where SearchPoint looks</h2>
              <p className="sp-section-kicker">
                Connect PCs, Microsoft 365, file hosts, code, and messaging.
              </p>
              <figure
                className="sp-feature-visual"
                style={{ margin: "24px 0 20px" }}>
                <FeatureImage
                  src={IMAGES.connects}
                  alt="Diagram showing SearchPoint connected to OneDrive, SharePoint, Outlook, WhatsApp, Dropbox, Slack, GitHub, Azure DevOps, and local storage."
                  width={1408}
                  height={768}
                  sizes="(min-width: 1080px) 1040px, 100vw"
                />
              </figure>
              <div className="sp-sources">
                <div className="sp-source">
                  <strong>Local storage</strong>
                  <span>
                    PC and network folders your users actually save into.
                  </span>
                </div>
                <div className="sp-source">
                  <strong>OneDrive</strong>
                  <span>Personal and shared cloud files in Microsoft 365.</span>
                </div>
                <div className="sp-source">
                  <strong>SharePoint</strong>
                  <span>Team sites, libraries, and published records.</span>
                </div>
                <div className="sp-source">
                  <strong>Outlook</strong>
                  <span>
                    Mail, calendars, and shared mailboxes you connect for
                    search.
                  </span>
                </div>
                <div className="sp-source">
                  <strong>WhatsApp</strong>
                  <span>Approved WhatsApp accounts.</span>
                </div>
                <div className="sp-source">
                  <strong>Dropbox</strong>
                  <span>
                    Team folders and synced files in connected Dropbox spaces.
                  </span>
                </div>
                <div className="sp-source">
                  <strong>Slack</strong>
                  <span>
                    Channels, direct messages, and file shares from linked
                    workspaces.
                  </span>
                </div>
                <div className="sp-source">
                  <strong>GitHub</strong>
                  <span>
                    Repos, issues, discussions, and wikis from repositories you
                    index.
                  </span>
                </div>
                <div className="sp-source">
                  <strong>Azure DevOps</strong>
                  <span>
                    Boards, repos, wikis, and pipelines in your Azure DevOps
                    projects.
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="sp-section sp-feature-intro" id="security">
            <div className="sp-wrap">
              <h2>Security and deployment</h2>
              <p className="sp-section-kicker">
                Your files stay where you run them. We do not warehouse full
                copies on our side.
              </p>
            </div>
          </section>

          <section className="sp-feature-section">
            <div className="sp-wrap-wide">
              <div className="sp-feature-split">
                <div className="sp-feature-copy">
                  <h3>No warehouse of raw files on our side</h3>
                  <p>
                    We index file metadata and search keywords derived from your
                    content; keywords are sanitized to strip sensitive
                    information under your rules. Full documents and extracted
                    text are not stored on our side—
                    <strong>your files stay where you already keep them</strong>
                    .
                  </p>
                </div>
                <figure className="sp-feature-visual">
                  <FeatureImage
                    src={IMAGES.noWarehouse}
                    alt="Diagram: tags, keywords, date, and author are extracted from a source file into an index database; full file warehouse storage is not used."
                    width={1408}
                    height={768}
                  />
                </figure>
              </div>
            </div>
          </section>

          <section className="sp-feature-section">
            <div className="sp-wrap-wide">
              <div className="sp-feature-split sp-feature-split--reverse">
                <div className="sp-feature-copy">
                  <h3>Permissions carry through</h3>
                  <p>
                    Results honor Microsoft 365 ACLs and filesystem rights. If
                    you cannot open it at the source,{" "}
                    <strong>you CANNOT see it here</strong>.
                  </p>
                </div>
                <figure className="sp-feature-visual">
                  <FeatureImage
                    src={IMAGES.permissions}
                    alt="Diagram: Microsoft 365 ACLs and filesystem permissions carry through to SearchPoint—users only see what they can open at the source."
                    width={1408}
                    height={768}
                  />
                </figure>
              </div>
            </div>
          </section>

          <section className="sp-feature-section">
            <div className="sp-wrap-wide">
              <div className="sp-feature-split">
                <div className="sp-feature-copy">
                  <h3>On-premise install</h3>
                  <p>
                    Run SearchPoint inside your network on your hardware and
                    your retention standards. We work with your team to plan
                    capacity and how SearchPoint should be deployed so it fits
                    your environment.
                  </p>
                </div>
                <figure className="sp-feature-visual">
                  <FeatureImage
                    src={IMAGES.onPrem}
                    alt="Diagram: SearchPoint running on your network, on your hardware, with your retention and deployment choices."
                    width={1408}
                    height={768}
                  />
                </figure>
              </div>
            </div>
          </section>

          <section className="sp-section" id="ai-knowledge">
            <div className="sp-wrap sp-wrap-wide">
              <h2>The knowledge layer for AI apps and agents</h2>
              <p className="sp-section-kicker">
                Ground assistants in the same documents your people already
                search—not a separate silo.
              </p>
              <p className="sp-knowledge-intro">
                Large models and agents need fast, trustworthy context.
                SearchPoint sits underneath them as a retrieval layer: one index
                across PCs, Microsoft 365, and the connectors you enable, with
                permissions enforced end to end.
              </p>

              <div className="sp-sources">
                <div className="sp-source">
                  <strong>One corpus, many clients</strong>
                  <span>
                    Build once: desktop search, mobile, and any AI surface all
                    query the same indexed knowledge.
                  </span>
                </div>
                <div className="sp-source">
                  <strong>Provenance you can show</strong>
                  <span>
                    Return snippets, titles, and locations so apps can cite
                    sources and users can verify.
                  </span>
                </div>
                <div className="sp-source">
                  <strong>Same rules as search</strong>
                  <span>
                    Agents inherit ACLs and filesystem rights—no accidental
                    exposure across teams.
                  </span>
                </div>
              </div>
              <p className="sp-knowledge-intro">
                Your copilots, internal bots, and automation can call into that
                layer so answers stay tied to real files, mail, and chats in
                your environment—not a generic snapshot of the public web.
              </p>
            </div>
          </section>

          <section className="sp-feature-section" id="feature-answers">
            <div className="sp-wrap-wide">
              <div className="sp-feature-split sp-feature-split--reverse">
                <div className="sp-feature-copy">
                  <h3>Answers you can verify</h3>
                  <p>
                    By using SearchPoint's MCP, you can ask in plain
                    language—for example, “What was the invoice amount for
                    company X last month?”—and open the proof: document owners,
                    quoted excerpts, and links to the exact files and folders
                    behind the answer so anyone can re-check the same trail.
                  </p>
                </div>
                <figure className="sp-feature-visual">
                  <FeatureImage
                    src={IMAGES.citedAnswer}
                    alt="SearchPoint answer with cited sources and proof from SharePoint documents and Outlook."
                    width={1371}
                    height={735}
                  />
                </figure>
              </div>
            </div>
          </section>

          <section className="sp-cta" id="contact">
            <div className="sp-wrap">
              <h2>Get started</h2>
              <p>
                Share your M365 setup and constraints. We’ll respond with a
                clear next step and a tailored demo.
              </p>
              <a className="sp-btn sp-btn-primary" href={INQUIRY_MAILTO_HREF}>
                Email us
              </a>
            </div>
          </section>
        </main>

        <footer className="sp-footer">
          <div className="sp-wrap">
            <p>
              <strong>SearchPoint</strong> — Search across PCs and Microsoft
              365. © <CurrentYear />
            </p>
          </div>
        </footer>
      </Lightbox>
    </div>
  );
}
