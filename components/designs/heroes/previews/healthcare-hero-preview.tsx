import { HeroThumbnail } from "./hero-thumbnail";
import { HealthcareHero } from "../healthcare-hero";
import { samples } from "./sample-data";
import { SampleAction } from "./sample-action";
function Sample({ staticPreview = false }: { staticPreview?: boolean }) {
  return (
    <HealthcareHero
      {...samples.healthcare}
      imageSrc="/heroes/consultation-care.jpg"
      imageAlt="血圧計をつけた患者に、医師が説明する診察室の様子"
      reservation={
        <SampleAction
          staticPreview={staticPreview}
          label="Web予約"
          title="診療予約"
          description="ご連絡先の入力を確認できます。実際の予約は行いません。"
          form
        />
      }
      phone={
        <SampleAction
          staticPreview={staticPreview}
          label="電話予約のご案内"
          title="電話予約"
          description="実際の電話番号は掲載していません。再利用時に医療機関の番号を設定してください。"
        />
      }
      access={<p className="hj-clinic-location">あおば駅 徒歩3分 ／ 初診の方もご相談ください</p>}
    >
      <div className="hj-clinic-hours">
        <h2>診療時間</h2>
        <table>
          <caption className="sr-only">外来診療の受付時間</caption>
          <thead>
            <tr>
              <th scope="col">受付時間</th>
              <th scope="col">月・火・木・金</th>
              <th scope="col">水・土</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">9:00–12:30</th>
              <td>○</td>
              <td>○</td>
            </tr>
            <tr>
              <th scope="row">15:00–18:00</th>
              <td>○</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="hj-clinic-foot">
        休診：日曜・祝日
        <br />
        保険証またはマイナンバーカード、
        <br />
        お薬手帳をお持ちください。
      </p>
    </HealthcareHero>
  );
}
export function HealthcareHeroPreview() {
  return <Sample />;
}
export function HealthcareHeroThumbnail() {
  return <HeroThumbnail id="healthcare-hero" />;
}
