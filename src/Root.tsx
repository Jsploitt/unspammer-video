import { Composition } from "remotion";
import { UnspammerComposition } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Unspammer"
        component={UnspammerComposition}
        durationInFrames={280}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
