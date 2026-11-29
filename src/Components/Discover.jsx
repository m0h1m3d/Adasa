import CategoryPreview from "./CategoryPreview";
import Pill from "./Pill";

export default function Discover() {
  return (
    <div className="py-24 bg-[#111111] relative border-y border-[#262626]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 flex flex-col items-center">
          <Pill text={"التصنيفات"} width={'40'}/>
          <h2 class="text-6xl text-white mb-6">استكشف حسب الموضوع</h2>
          <p class="text-neutral-500 max-w-lg mx-auto">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <CategoryPreview icon={'sun'} title={'إضاءة'} num={3}/>
            <CategoryPreview icon={'person'} title={'بورتريه'} num={3}/>
            <CategoryPreview icon={'mountain-sun'} title={'مناظر طبيعية'} num={3}/>
            <CategoryPreview icon={'sliders'} title={'تقنيات'} num={3}/>
            <CategoryPreview icon={'sun'} title={'معدات'} num={3}/>
        </div>
      </div>
    </div>
  );
}
