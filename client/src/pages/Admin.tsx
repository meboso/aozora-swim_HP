import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import {
  LogIn, LogOut, Plus, Trash2, Edit3, Save, X, Upload,
  Bell, Users, Camera, HelpCircle, Mail, Shield, Waves
} from "lucide-react";
import {
  supabase, noticesApi, membersApi, galleryApi, faqsApi, contactsApi,
  Notice, Member, GalleryItem, WelcomeFaq, ContactMessage
} from "@/lib/supabase";

type Tab = "notices" | "members" | "gallery" | "faqs" | "contacts";

export default function Admin() {
  const [, navigate] = useLocation();
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("notices");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError("メールアドレスまたはパスワードが正しくありません");
    setLoginLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center text-muted-foreground">読み込み中...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-muted/30">
        <div className="bg-card rounded-2xl border border-border p-10 w-full max-w-md shadow-lg">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-secondary" />
            </div>
            <h1 className="text-2xl font-black text-foreground">管理画面ログイン</h1>
            <p className="text-sm text-muted-foreground mt-1">幹部専用エリア</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
                {loginError}
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">メールアドレス</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                placeholder="admin@aozora-swim.jp"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">パスワード</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loginLoading}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-secondary text-secondary-foreground font-bold rounded-xl hover:bg-secondary/90 transition-all disabled:opacity-50"
            >
              <LogIn size={18} />
              {loginLoading ? "ログイン中..." : "ログイン"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "notices", label: "お知らせ", icon: Bell },
    { id: "members", label: "部員管理", icon: Users },
    { id: "gallery", label: "ギャラリー", icon: Camera },
    { id: "faqs", label: "FAQ", icon: HelpCircle },
    { id: "contacts", label: "お問い合わせ", icon: Mail },
  ];

  return (
    <div className="min-h-screen pt-20 bg-muted/30">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-16 z-20">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
              <Shield size={18} className="text-secondary" />
            </div>
            <div>
              <h1 className="font-black text-foreground text-sm">管理画面</h1>
              <p className="text-xs text-muted-foreground">{session.user.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2 rounded-lg hover:bg-muted"
          >
            <LogOut size={16} /> ログアウト
          </button>
        </div>
        {/* Tabs */}
        <div className="container">
          <div className="flex gap-1 overflow-x-auto pb-0">
            {tabs.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                  tab === t.id
                    ? "border-secondary text-secondary"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <t.icon size={15} />
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-8">
        {tab === "notices" && <NoticesTab />}
        {tab === "members" && <MembersTab />}
        {tab === "gallery" && <GalleryTab />}
        {tab === "faqs" && <FaqsTab />}
        {tab === "contacts" && <ContactsTab />}
      </div>
    </div>
  );
}

/* ===== NOTICES TAB ===== */
function NoticesTab() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Notice | null>(null);
  const [form, setForm] = useState<{ title: string; content: string; category: string; is_pinned: boolean }>({ title: "", content: "", category: "general", is_pinned: false });

  const load = () => noticesApi.getAll().then(({ data }) => { setNotices(data || []); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!form.title) return;
    if (editing) {
      await noticesApi.update(editing.id, form as any);
    } else {
      await noticesApi.create({ ...form, published_at: new Date().toISOString() } as any);
    }
    setShowForm(false); setEditing(null); setForm({ title: "", content: "", category: "general", is_pinned: false });
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("削除しますか？")) return;
    await noticesApi.delete(id);
    load();
  };

  const startEdit = (n: Notice) => {
    setEditing(n);
    setForm({ title: n.title, content: n.content || "", category: n.category, is_pinned: n.is_pinned });
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-foreground">お知らせ管理</h2>
        <button onClick={() => { setShowForm(true); setEditing(null); setForm({ title: "", content: "", category: "general", is_pinned: false }); }}
          className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-xl text-sm font-semibold hover:bg-secondary/90 transition-colors">
          <Plus size={16} /> 新規追加
        </button>
      </div>
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6 mb-6">
          <h3 className="font-bold text-foreground mb-4">{editing ? "編集" : "新規お知らせ"}</h3>
          <div className="space-y-4">
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="タイトル *" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50" />
            <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} placeholder="内容" rows={4} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none" />
            <div className="flex gap-4 flex-wrap">
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50">
                <option value="general">お知らせ</option>
                <option value="event">イベント</option>
                <option value="result">大会結果</option>
                <option value="welcome">新歓</option>
              </select>
              <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                <input type="checkbox" checked={form.is_pinned} onChange={e => setForm(f => ({ ...f, is_pinned: e.target.checked }))} className="rounded" />
                固定表示
              </label>
            </div>
            <div className="flex gap-3">
              <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-secondary-foreground rounded-xl text-sm font-semibold hover:bg-secondary/90 transition-colors"><Save size={15} /> 保存</button>
              <button onClick={() => { setShowForm(false); setEditing(null); }} className="flex items-center gap-2 px-5 py-2.5 bg-muted text-muted-foreground rounded-xl text-sm font-semibold hover:bg-muted/80 transition-colors"><X size={15} /> キャンセル</button>
            </div>
          </div>
        </div>
      )}
      {loading ? <div className="text-center py-8 text-muted-foreground">読み込み中...</div> : (
        <div className="space-y-3">
          {notices.map(n => (
            <div key={n.id} className="bg-card rounded-2xl border border-border p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-bold text-foreground text-sm">{n.title}</span>
                  {n.is_pinned && <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">固定</span>}
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{n.category}</span>
                </div>
                <p className="text-xs text-muted-foreground">{new Date(n.published_at).toLocaleDateString("ja-JP")}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => startEdit(n)} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><Edit3 size={15} /></button>
                <button onClick={() => handleDelete(n.id)} className="p-2 rounded-lg hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-500"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== MEMBERS TAB ===== */
function MembersTab() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [form, setForm] = useState<{ name: string; grade: string; role: string; specialty: string; comment: string; image_url: string }>({ name: "", grade: "1", role: "", specialty: "", comment: "", image_url: "" });
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => membersApi.getAll().then(({ data }) => { setMembers(data || []); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `members/${Date.now()}.${ext}`;
    const { data, error } = await supabase.storage.from("swim-assets").upload(path, file, { upsert: true });
    if (!error && data) {
      const { data: { publicUrl } } = supabase.storage.from("swim-assets").getPublicUrl(data.path);
      setForm(f => ({ ...f, image_url: publicUrl }));
    }
    setUploading(false);
  };

  const handleSave = async () => {
    if (!form.name) return;
    if (editing) {
      await membersApi.update(editing.id, form as any);
    } else {
      await membersApi.create({ ...form, sort_order: 0 } as any);
    }
    setShowForm(false); setEditing(null); setForm({ name: "", grade: "1", role: "", specialty: "", comment: "", image_url: "" });
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("削除しますか？")) return;
    await membersApi.delete(id);
    load();
  };

  const startEdit = (m: Member) => {
    setEditing(m);
    setForm({ name: m.name, grade: m.grade, role: m.role || "", specialty: m.specialty || "", comment: m.comment || "", image_url: m.image_url || "" });
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-foreground">部員管理</h2>
        <button onClick={() => { setShowForm(true); setEditing(null); setForm({ name: "", grade: "1", role: "", specialty: "", comment: "", image_url: "" }); }}
          className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-xl text-sm font-semibold hover:bg-secondary/90 transition-colors">
          <Plus size={16} /> 部員追加
        </button>
      </div>
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6 mb-6">
          <h3 className="font-bold text-foreground mb-4">{editing ? "部員編集" : "部員追加"}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="名前 *" className="px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50" />
            <select value={form.grade} onChange={e => setForm(f => ({ ...f, grade: e.target.value }))} className="px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50">
              <option value="1">1年生</option>
              <option value="2">2年生</option>
              <option value="3">3年生</option>
              <option value="4">4年生</option>
            </select>
            <input value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} placeholder="役職（部長・副部長など）" className="px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50" />
            <input value={form.specialty} onChange={e => setForm(f => ({ ...f, specialty: e.target.value }))} placeholder="専門種目（自由形・平泳ぎなど）" className="px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50" />
            <input value={form.comment} onChange={e => setForm(f => ({ ...f, comment: e.target.value }))} placeholder="一言コメント" className="px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 sm:col-span-2" />
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-foreground mb-2">プロフィール写真</label>
              <div className="flex items-center gap-4">
                {form.image_url && <img src={form.image_url} alt="preview" className="w-16 h-16 rounded-xl object-cover border border-border" />}
                <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
                  className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-xl text-sm font-semibold hover:bg-muted transition-colors disabled:opacity-50">
                  <Upload size={15} /> {uploading ? "アップロード中..." : "写真を選択"}
                </button>
                <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-secondary-foreground rounded-xl text-sm font-semibold hover:bg-secondary/90 transition-colors"><Save size={15} /> 保存</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="flex items-center gap-2 px-5 py-2.5 bg-muted text-muted-foreground rounded-xl text-sm font-semibold hover:bg-muted/80 transition-colors"><X size={15} /> キャンセル</button>
          </div>
        </div>
      )}
      {loading ? <div className="text-center py-8 text-muted-foreground">読み込み中...</div> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map(m => (
            <div key={m.id} className="bg-card rounded-2xl border border-border p-4 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-muted overflow-hidden shrink-0">
                {m.image_url ? <img src={m.image_url} alt={m.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><Users size={20} className="text-muted-foreground" /></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 flex-wrap mb-0.5">
                  <span className="font-bold text-foreground text-sm">{m.name}</span>
                  {m.role && <span className="text-xs bg-secondary/10 text-secondary px-1.5 py-0.5 rounded-full">{m.role}</span>}
                </div>
                    <p className="text-xs text-muted-foreground">{m.grade}年生{m.specialty ? ` · ${m.specialty}` : ""}</p>
                    {/* eslint-disable-next-line @typescript-eslint/no-unused-vars */}
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => startEdit(m)} className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><Edit3 size={14} /></button>
                <button onClick={() => handleDelete(m.id)} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-500"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== GALLERY TAB ===== */
function GalleryTab() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", category: "competition", taken_at: "", image_url: "" });
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = () => galleryApi.getAll().then(({ data }) => { setItems(data || []); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `gallery/${Date.now()}.${ext}`;
    const { data, error } = await supabase.storage.from("swim-assets").upload(path, file, { upsert: true });
    if (!error && data) {
      const { data: { publicUrl } } = supabase.storage.from("swim-assets").getPublicUrl(data.path);
      setForm(f => ({ ...f, image_url: publicUrl }));
    }
    setUploading(false);
  };

  const handleSave = async () => {
    if (!form.title || !form.image_url) return;
    await galleryApi.create({ ...form, file_key: form.image_url } as any);
    setShowForm(false); setForm({ title: "", description: "", category: "competition", taken_at: "", image_url: "" });
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("削除しますか？")) return;
    await galleryApi.delete(id);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-foreground">ギャラリー管理</h2>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-xl text-sm font-semibold hover:bg-secondary/90 transition-colors">
          <Plus size={16} /> 写真追加
        </button>
      </div>
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6 mb-6">
          <h3 className="font-bold text-foreground mb-4">写真追加</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">写真 *</label>
              <div className="flex items-center gap-4">
                {form.image_url && <img src={form.image_url} alt="preview" className="w-20 h-20 rounded-xl object-cover border border-border" />}
                <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
                  className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-xl text-sm font-semibold hover:bg-muted transition-colors disabled:opacity-50">
                  <Upload size={15} /> {uploading ? "アップロード中..." : "写真を選択"}
                </button>
                <input ref={fileRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="タイトル *" className="px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50" />
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50">
                <option value="competition">大会</option>
                <option value="practice">練習</option>
                <option value="event">イベント</option>
                <option value="other">その他</option>
              </select>
              <input type="date" value={form.taken_at} onChange={e => setForm(f => ({ ...f, taken_at: e.target.value }))} className="px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50" />
              <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="説明（任意）" className="px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50" />
            </div>
            <div className="flex gap-3">
              <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-secondary-foreground rounded-xl text-sm font-semibold hover:bg-secondary/90 transition-colors"><Save size={15} /> 保存</button>
              <button onClick={() => setShowForm(false)} className="flex items-center gap-2 px-5 py-2.5 bg-muted text-muted-foreground rounded-xl text-sm font-semibold hover:bg-muted/80 transition-colors"><X size={15} /> キャンセル</button>
            </div>
          </div>
        </div>
      )}
      {loading ? <div className="text-center py-8 text-muted-foreground">読み込み中...</div> : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map(item => (
            <div key={item.id} className="relative group rounded-2xl overflow-hidden border border-border aspect-square">
              <img src={item.image_url} alt={item.title ?? ""} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-3">
                <p className="text-white text-xs font-bold text-center">{item.title}</p>
                <button onClick={() => handleDelete(item.id)} className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-semibold hover:bg-red-600 transition-colors">
                  <Trash2 size={12} /> 削除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== FAQS TAB ===== */
function FaqsTab() {
  const [faqs, setFaqs] = useState<WelcomeFaq[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<WelcomeFaq | null>(null);
  const [form, setForm] = useState<{ question: string; answer: string; sort_order: number }>({ question: "", answer: "", sort_order: 0 });

  const load = () => faqsApi.getAll().then(({ data }) => { setFaqs(data || []); setLoading(false); });
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!form.question || !form.answer) return;
    if (editing) {
      await faqsApi.update(editing.id, form);
    } else {
      await faqsApi.create({ ...form, is_active: true } as any);
    }
    setShowForm(false); setEditing(null); setForm({ question: "", answer: "", sort_order: 0 });
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("削除しますか？")) return;
    await faqsApi.delete(id);
    load();
  };

  const startEdit = (f: WelcomeFaq) => {
    setEditing(f);
    setForm({ question: f.question, answer: f.answer, sort_order: f.sort_order });
    setShowForm(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black text-foreground">FAQ管理</h2>
        <button onClick={() => { setShowForm(true); setEditing(null); setForm({ question: "", answer: "", sort_order: faqs.length }); }}
          className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-xl text-sm font-semibold hover:bg-secondary/90 transition-colors">
          <Plus size={16} /> FAQ追加
        </button>
      </div>
      {showForm && (
        <div className="bg-card rounded-2xl border border-border p-6 mb-6">
          <h3 className="font-bold text-foreground mb-4">{editing ? "FAQ編集" : "FAQ追加"}</h3>
          <div className="space-y-4">
            <input value={form.question} onChange={e => setForm(f => ({ ...f, question: e.target.value }))} placeholder="質問 *" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50" />
            <textarea value={form.answer} onChange={e => setForm(f => ({ ...f, answer: e.target.value }))} placeholder="回答 *" rows={3} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 resize-none" />
            <div className="flex gap-3">
              <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-secondary-foreground rounded-xl text-sm font-semibold hover:bg-secondary/90 transition-colors"><Save size={15} /> 保存</button>
              <button onClick={() => { setShowForm(false); setEditing(null); }} className="flex items-center gap-2 px-5 py-2.5 bg-muted text-muted-foreground rounded-xl text-sm font-semibold hover:bg-muted/80 transition-colors"><X size={15} /> キャンセル</button>
            </div>
          </div>
        </div>
      )}
      {loading ? <div className="text-center py-8 text-muted-foreground">読み込み中...</div> : (
        <div className="space-y-3">
          {faqs.map(faq => (
            <div key={faq.id} className="bg-card rounded-2xl border border-border p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="font-bold text-foreground text-sm mb-1">Q. {faq.question}</p>
                <p className="text-sm text-muted-foreground">A. {faq.answer}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => startEdit(faq)} className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><Edit3 size={15} /></button>
                <button onClick={() => handleDelete(faq.id)} className="p-2 rounded-lg hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-500"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ===== CONTACTS TAB ===== */
function ContactsTab() {
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const load = () => contactsApi.getAll().then(({ data }) => { setContacts(data || []); setLoading(false); });
  useEffect(() => { load(); }, []);

  const markRead = async (id: number) => {
    await contactsApi.markRead(id);
    load();
  };

  return (
    <div>
      <h2 className="text-xl font-black text-foreground mb-6">お問い合わせ管理</h2>
      {loading ? <div className="text-center py-8 text-muted-foreground">読み込み中...</div> : (
        <div className="space-y-3">
          {contacts.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">お問い合わせはありません</div>
          ) : contacts.map(c => (
            <div key={c.id} className={`bg-card rounded-2xl border p-5 cursor-pointer hover:border-secondary/50 transition-colors ${!c.is_read ? "border-secondary/30 bg-secondary/5" : "border-border"}`}
              onClick={() => { setSelected(c); if (!c.is_read) markRead(c.id); }}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    {!c.is_read && <span className="w-2 h-2 rounded-full bg-secondary shrink-0" />}
                    <span className="font-bold text-foreground text-sm">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.email}</span>
                  </div>
                  {c.subject && <p className="text-sm font-medium text-foreground mb-1">{c.subject}</p>}
                  <p className="text-sm text-muted-foreground truncate">{c.message}</p>
                </div>
                <p className="text-xs text-muted-foreground shrink-0">{new Date(c.created_at).toLocaleDateString("ja-JP")}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-card rounded-2xl border border-border p-8 max-w-lg w-full shadow-xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="font-black text-foreground text-lg">{selected.name}</h3>
                <p className="text-sm text-muted-foreground">{selected.email}</p>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 rounded-lg hover:bg-muted transition-colors"><X size={18} /></button>
            </div>
            {selected.subject && <p className="font-bold text-foreground mb-3">{selected.subject}</p>}
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap text-sm">{selected.message}</p>
            <p className="text-xs text-muted-foreground mt-4">{new Date(selected.created_at).toLocaleString("ja-JP")}</p>
          </div>
        </div>
      )}
    </div>
  );
}
