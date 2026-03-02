import { useState, useEffect } from "react";
import { Users, Waves } from "lucide-react";
import { membersApi, Member } from "@/lib/supabase";

const gradeLabels: Record<string, string> = { "1": "1年生", "2": "2年生", "3": "3年生", "4": "4年生" };

export default function Members() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGrade, setSelectedGrade] = useState<string>("all");

  useEffect(() => {
    membersApi.getAll().then(({ data }) => {
      setMembers(data || []);
      setLoading(false);
    });
  }, []);

  const grades = ["all", "1", "2", "3", "4"];
  const filtered = selectedGrade === "all" ? members : members.filter(m => m.grade === selectedGrade);
  const grouped = filtered.reduce<Record<string, Member[]>>((acc, m) => {
    if (!acc[m.grade]) acc[m.grade] = [];
    acc[m.grade].push(m);
    return acc;
  }, {});

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24 bg-hero-gradient overflow-hidden">
        <div className="container relative z-10 text-center text-white">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-sm text-cyan-200">
            <Users size={14} /> Members
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-4">部員紹介</h1>
          <p className="text-white/70 text-lg">青空大学水泳部のメンバーたち</p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-background border-b border-border sticky top-16 z-30 bg-white/95 backdrop-blur-md">
        <div className="container">
          <div className="flex gap-2 flex-wrap justify-center">
            {grades.map(g => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  selectedGrade === g
                    ? "bg-secondary text-secondary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {g === "all" ? "全学年" : gradeLabels[g]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Members */}
      <section className="py-16 bg-background">
        <div className="container">
          {loading ? (
            <div className="text-center py-20 text-muted-foreground">読み込み中...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">部員情報がありません</div>
          ) : (
            <div className="space-y-16">
              {(selectedGrade === "all" ? ["1", "2", "3", "4"] : [selectedGrade]).map(grade => {
                const gradeMembers = grouped[grade];
                if (!gradeMembers || gradeMembers.length === 0) return null;
                return (
                  <div key={grade}>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="h-px flex-1 bg-border" />
                      <div className="flex items-center gap-2 px-6 py-2 bg-secondary/10 rounded-full">
                        <Waves size={16} className="text-secondary" />
                        <span className="font-bold text-secondary">{gradeLabels[grade]}</span>
                        <span className="text-sm text-muted-foreground">({gradeMembers.length}名)</span>
                      </div>
                      <div className="h-px flex-1 bg-border" />
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                      {gradeMembers.map(member => (
                        <div key={member.id} className="bg-card rounded-2xl border border-border overflow-hidden card-hover text-center group">
                          <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 relative overflow-hidden">
                            {member.image_url ? (
                              <img src={member.image_url} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                                  <Users size={28} className="text-secondary" />
                                </div>
                              </div>
                            )}
                            {member.role && (
                              <div className="absolute top-2 left-2">
                                <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground font-semibold">
                                  {member.role}
                                </span>
                              </div>
                            )}
                          </div>
                          <div className="p-3">
                            <h3 className="font-bold text-foreground text-sm mb-0.5">{member.name}</h3>
                            {member.specialty && (
                              <p className="text-xs text-secondary font-medium mb-1">{member.specialty}</p>
                            )}
                            {member.comment && (
                              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">「{member.comment}」</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
