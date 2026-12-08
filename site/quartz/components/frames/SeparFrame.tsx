import { PageFrame, PageFrameProps } from "./types"
import HeaderConstructor from "../Header"
import { Checked, Draft, Happened, TopNav } from "../separ/parts"

const Header = HeaderConstructor()

/**
 * Design A (issue #21): Quartz's default frame reduced to a top bar over one column: the sidebars buried the way in
 * under a file tree and a graph.
 */
export const SeparFrame: PageFrame = {
  name: "separ",
  render({
    componentData,
    header,
    beforeBody,
    pageBody: Content,
    afterBody,
    left,
    footer,
  }: PageFrameProps) {
    // The home page gives no advice itself: its draft note goes under the choices, not above them.
    const home = /^index(\.fa)?$/.test(componentData.fileData?.slug ?? "")
    return (
      <>
        <header class="sep-top">
          <div class="sep-top-in">
            <TopNav {...componentData} />
            <div class="sep-tools">
              {left.map((BodyComponent) => (
                <BodyComponent {...componentData} />
              ))}
            </div>
          </div>
        </header>
        <div class="center">
          <div class="page-header">
            <Header {...componentData}>
              {header.map((HeaderComponent) => (
                <HeaderComponent {...componentData} />
              ))}
            </Header>
            <div class="popover-hint">
              {beforeBody.map((BodyComponent) => (
                <BodyComponent {...componentData} />
              ))}
            </div>
          </div>
          {!home && <Draft {...componentData} />}
          <Checked {...componentData} />
          <Happened {...componentData} />
          <Content {...componentData} />
          {home && <Draft {...componentData} />}
          <hr />
          <div class="page-footer">
            {afterBody.map((BodyComponent) => (
              <BodyComponent {...componentData} />
            ))}
          </div>
        </div>
        {footer.map((FooterComponent) => (
          <FooterComponent {...componentData} />
        ))}
      </>
    )
  },
}
