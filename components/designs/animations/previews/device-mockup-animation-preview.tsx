import { DeviceMockupAnimation } from "../device-mockup-animation";
import { PreviewFrame } from "./preview-parts";
import { DeviceDesktopScreen, DeviceMobileScreen } from "./device-screens";
export function DeviceMockupAnimationPreview() {
  return (
    <PreviewFrame wide>
      <DeviceMockupAnimation desktop={<DeviceDesktopScreen />} mobile={<DeviceMobileScreen />} />
    </PreviewFrame>
  );
}
