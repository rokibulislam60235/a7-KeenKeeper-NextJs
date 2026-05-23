"use client";

import Image from "next/image";
import Link from "next/link";

const Friends = ({ data }) => {

  const totalFriends = data.length;

  const onTrack = data.filter(
    (friend) => friend.status === "nurtured"
  ).length;

  const needAttention = data.filter(
    (friend) => friend.status === "overdue"
  ).length;

  const interactionsThisMonth = data.filter(
    (friend) => friend.days_since_contact <= 30
  ).length;

  return (
    <section className="w-full max-w-[1110px] mx-auto mt-10">

      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">

        <div className="bg-white border border-[#EAEAEA] rounded-[8px] h-[100px] flex flex-col justify-center items-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h2 className="text-[36px] font-bold text-[#244D3F] leading-none">
            {totalFriends}
          </h2>

          <p className="text-[14px] text-[#64748B] mt-2">
            Total Friends
          </p>
        </div>

        <div className="bg-white border border-[#EAEAEA] rounded-[8px] h-[100px] flex flex-col justify-center items-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h2 className="text-[36px] font-bold text-[#244D3F] leading-none">
            {onTrack}
          </h2>

          <p className="text-[14px] text-[#64748B] mt-2">
            On Track
          </p>
        </div>

        <div className="bg-white border border-[#EAEAEA] rounded-[8px] h-[100px] flex flex-col justify-center items-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h2 className="text-[36px] font-bold text-[#244D3F] leading-none">
            {needAttention}
          </h2>

          <p className="text-[14px] text-[#64748B] mt-2">
            Need Attention
          </p>
        </div>

        <div className="bg-white border border-[#EAEAEA] rounded-[8px] h-[100px] flex flex-col justify-center items-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          <h2 className="text-[36px] font-bold text-[#244D3F] leading-none">
            {interactionsThisMonth}
          </h2>

          <p className="text-[14px] text-[#64748B] mt-2">
            Interactions This Month
          </p>
        </div>
      </div>

      
      <h2 className="text-[32px] font-bold text-[#0F172A] mb-8">
        Your Friends
      </h2>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {data.map((friend) => {

          let statusText = "";
          let statusClass = "";

          if (friend.status === "nurtured") {
            statusText = "On-Track";
            statusClass = "bg-[#244D3F] text-white";
          }

          if (friend.status === "almost_due") {
            statusText = "Almost Due";
            statusClass = "bg-[#F6B94C] text-white";
          }

          if (friend.status === "overdue") {
            statusText = "Overdue";
            statusClass = "bg-[#EF4444] text-white";
          }

          return (
            <Link
              href={`/friends/${friend.id}`}
              key={friend.id}
              className="block"
            >
              <div className="bg-white border border-[#EAEAEA] rounded-[8px] px-6 py-7 flex flex-col items-center text-center shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer min-h-[250px]">

                
                <div className="relative w-[72px] h-[72px] rounded-full overflow-hidden mb-5">
                  <Image
                    src={friend.picture}
                    alt={friend.name}
                    fill
                    className="object-cover"
                  />
                </div>

                
                <h3 className="text-[28px] font-bold text-[#1E293B] leading-none mb-3">
                  {friend.name}
                </h3>

                
                <p className="text-[14px] text-[#94A3B8] mb-4">
                  {friend.days_since_contact}d ago
                </p>

                
                <div className="flex gap-2 flex-wrap justify-center mb-4">
                  {friend.tags.slice(0, 2).map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#DCFCE7] text-[#4D7C57] text-[11px] font-medium px-3 py-[4px] rounded-full uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                
                <span
                  className={`text-[11px] font-semibold px-4 py-[6px] rounded-full ${statusClass}`}
                >
                  {statusText}
                </span>

              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Friends;