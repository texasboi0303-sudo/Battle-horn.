import { Composition } from "remotion";
import { StopScrolling } from "./components/StopScrolling";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StopScrolling"
        component={StopScrolling}
        durationInFrames={120}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
