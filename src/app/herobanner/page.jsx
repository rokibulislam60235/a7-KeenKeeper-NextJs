import { UserPlus } from "lucide-react";

export default function HeroBannerPage() {
  return (
    <section className="w-full max-w-5xl mx-auto pt-16 px-6">
      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[12px] py-20 px-10 text-center">

        <h1 className="text-[56px] leading-[64px] font-bold text-[#0F172A]">
          Friends to keep close in your life
        </h1>

        <p className="mt-4 text-[#64748B] max-w-xl mx-auto text-[16px]">
          Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
        </p>

        <button className="mt-8 inline-flex items-center gap-2 bg-[#244D3F] hover:bg-[#1d3d31] text-white px-6 py-3 rounded-xl font-semibold">
          <UserPlus size={18} />
          Add a Friend
        </button>

      </div>
    </section>
  );
}