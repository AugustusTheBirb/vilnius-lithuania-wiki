import React from "react";
import Lottie from "lottie-react";

const LottiePlayer = ({ animationUrl, loop = true, autoplay = true, style = {}, className = "" }) => {
  const [animationData, setAnimationData] = React.useState(null);

  React.useEffect(() => {
    fetch(animationUrl)
      .then(response => response.json())
      .then(data => setAnimationData(data))
      .catch(error => console.error("Failed to load animation:", error));
  }, [animationUrl]);

  if (!animationData) {
    return <div className={className} style={style}>Loading...</div>;
  }

  return (
    <Lottie
      animationData={animationData}
      loop={loop}
      autoplay={autoplay}
      style={style}
      className={className}
    />
  );
};

export default LottiePlayer;
