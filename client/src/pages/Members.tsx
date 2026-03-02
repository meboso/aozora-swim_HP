import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { trpc } from "@/lib/trpc";
import { User } from "lucide-react";

const GRADE_LABELS: Record<string, string> = {
  "1": "1回生",
  "2": "2回生",
  "3": "3回生",
  "4": "4回生",
};

function MemberCard({ member }: { member: { id: number; name: string; grade: string; role?: string | null; specialty?: string | null; comment?: string | null; imageUrl?: string | null } }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden card-shadow card-shadow-hover group transition-all duration-300">
      {/* Photo */}
      <div className="relative aspect-square bg-muted overflow-hidden">
        {member.imageUrl ? (
          <img
            src={member.imageUrl}
            alt={member.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
            <User size={48} className="text-primary/30" />
          </div>
        )}
        {member.role && (
          <div className="absolute top-3 left-3">
            <span className="bg-navy text-white text-xs px-2.5 py-1 rounded-full font-medium tracking-wide">
              {member.role}
            </span>
          </div>
        )}
      </div>
      {/* Info */}
      <div className="p-4">
        <h3 className="font-serif-display text-lg font-semibold text-foreground mb-0.5">{member.name}</h3>
        {member.specialty && (
          <p className="text-xs text-gold font-medium tracking-wider mb-2">{member.specialty}</p>
        )}
        {member.comment && (
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
            "{member.comment}"
          </p>
        )}
      </div>
    </div>
  );
}

export default function Members() {
  const { data: members, isLoading } = trpc.members.list.useQuery();

  const grouped = members
    ? (["4", "3", "2", "1"] as const).reduce<Record<string, typeof members>>((acc, grade) => {
        const gradeMembers = members.filter((m) => m.grade === grade);
        if (gradeMembers.length > 0) acc[grade] = gradeMembers;
        return acc;
      }, {})
    : {};

  return (
    <div>
      <PageHero title="部員紹介" subtitle="Members" />

      <section className="py-20 md:py-28 bg-background">
        <div className="container">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : members && members.length > 0 ? (
            <div className="space-y-16">
              {Object.entries(grouped).map(([grade, gradeMembers]) => (
                <div key={grade}>
                  <SectionTitle
                    title={GRADE_LABELS[grade] ?? `${grade}回生`}
                    subtitle={`${grade}${grade === "1" ? "st" : grade === "2" ? "nd" : grade === "3" ? "rd" : "th"} Year`}
                  />
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                    {gradeMembers.map((member) => (
                      <MemberCard key={member.id} member={member} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-muted-foreground">
              <User size={48} className="mx-auto mb-4 opacity-30" />
              <p>部員情報は準備中です</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
