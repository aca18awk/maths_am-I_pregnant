import { type Result } from "../Form/helpers";
import {
  ResultsArea,
  ResultsText,
  ResultsProb,
  ResultsSection,
  ResultsContainer,
  References,
} from "./Results.style";
import { FormattedMessage } from "react-intl";
import { ImageContainer, IntroText, Image } from "../Intro/Intro.style";
import contraceptions from "./../../images/results.png";

interface ResultsProps {
  result: Result;
}

export default function Results({ result }: ResultsProps) {
  return (
    <>
      <ResultsContainer>
        <ImageContainer>
          <Image src={contraceptions} alt="different contraception methods" />
        </ImageContainer>
        <IntroText>
          <ResultsArea>
            <ResultsProb>
              <FormattedMessage id={"resultProbability"} />
              {result.probability * 100}%.*
            </ResultsProb>
            <ResultsSection>
              <FormattedMessage id={"menstruationH"} />:
            </ResultsSection>
            <ResultsText>{result.intercourse.ovulationDay}</ResultsText>
            <ResultsText>{result.intercourse.explanation}**</ResultsText>
            <ResultsSection>
              <FormattedMessage id={"contraceptionsH"} />:
            </ResultsSection>
            <ResultsText>{result.contraceptions.explanation}</ResultsText>
          </ResultsArea>
        </IntroText>
      </ResultsContainer>
      <References>
        <div>
          *<FormattedMessage id={"disclaimer1"} />
        </div>

        <div>
          **
          <FormattedMessage id={"disclaimer2"} />
        </div>
        <br></br>
        <div>
          <FormattedMessage id={"references"} />:
        </div>
        <div>
          <a
            href="https://academic.oup.com/aje/article/165/9/1088/90537"
            target="_blank"
            rel="noreferrer"
            style={{ color: "white" }}
          >
            'Effects of Sexual Intercourse Patterns in Time to Pregnancy
            Studies' (2007)
          </a>
        </div>
        <div>
          <a
            href="https://www.nhs.uk/conditions/contraception/how-effective-contraception"
            target="_blank"
            rel="noreferrer"
            style={{ color: "white" }}
          >
            <FormattedMessage id={"nhsSite"} />
          </a>
        </div>
      </References>
    </>
  );
}
