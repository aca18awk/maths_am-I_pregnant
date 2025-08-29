import { FooterArea, Icon } from "./Footer.style";
import { FormattedMessage } from "react-intl";
import githubIcon from "../../images/github.png";

export default function Footer() {
  return (
    <FooterArea>
      <div>
        <a href="https://storyset.com/people" style={{ color: "white" }}>
          <FormattedMessage id={"illustrationFooter"} />
        </a>
      </div>
      <div>Maths, am I pregnant 2025 &copy; </div>
      <div>
        <a href="https://github.com/aca18awk" target="_blank" rel="noreferrer">
          <Icon src={githubIcon} alt="github icon" />
        </a>
      </div>
    </FooterArea>
  );
}
