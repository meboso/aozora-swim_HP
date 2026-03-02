import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Bell,
  Users,
  Image,
  MessageSquare,
  LogOut,
  Plus,
  Trash2,
  Edit,
  Mail,
  CheckCircle,
  Calendar,
  HelpCircle,
  Menu,
  X,
} from "lucide-react";

// ===== NOTICES =====
function NoticesTab() {
  const utils = trpc.useUtils();
  const { data: notices } = trpc.notices.list.useQuery();
  const createMutation = trpc.notices.create.useMutation({
    onSuccess: () => { utils.notices.list.invalidate(); toast.success("お知らせを作成しました"); setOpen(false); resetForm(); },
    onError: () => toast.error("作成に失敗しました"),
  });
  const deleteMutation = trpc.notices.delete.useMutation({
    onSuccess: () => { utils.notices.list.invalidate(); toast.success("削除しました"); },
    onError: () => toast.error("削除に失敗しました"),
  });

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", category: "general" as const, isPinned: false });
  const resetForm = () => setForm({ title: "", content: "", category: "general", isPinned: false });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">お知らせ管理</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2"><Plus size={16} />新規作成</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>お知らせを作成</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>タイトル</Label>
                <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="タイトルを入力" />
              </div>
              <div className="space-y-1.5">
                <Label>カテゴリ</Label>
                <Select value={form.category} onValueChange={v => setForm({...form, category: v as typeof form.category})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">一般</SelectItem>
                    <SelectItem value="event">イベント</SelectItem>
                    <SelectItem value="result">大会結果</SelectItem>
                    <SelectItem value="welcome">新歓</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>内容</Label>
                <Textarea value={form.content} onChange={e => setForm({...form, content: e.target.value})} rows={4} placeholder="内容を入力" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="pinned" checked={form.isPinned} onChange={e => setForm({...form, isPinned: e.target.checked})} className="w-4 h-4" />
                <Label htmlFor="pinned">固定表示</Label>
              </div>
              <Button onClick={() => createMutation.mutate(form)} disabled={createMutation.isPending} className="w-full">
                {createMutation.isPending ? "作成中..." : "作成する"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="space-y-2">
        {notices?.map(n => (
          <div key={n.id} className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-border">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{n.title}</p>
              <p className="text-xs text-muted-foreground">{new Date(n.publishedAt).toLocaleDateString("ja-JP")} · {n.category}</p>
            </div>
            {n.isPinned && <span className="text-xs text-amber-600 font-medium">📌固定</span>}
            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive h-8 w-8" onClick={() => { if(confirm("削除しますか？")) deleteMutation.mutate({id: n.id}); }}>
              <Trash2 size={15} />
            </Button>
          </div>
        ))}
        {(!notices || notices.length === 0) && <p className="text-sm text-muted-foreground text-center py-8">お知らせはありません</p>}
      </div>
    </div>
  );
}

// ===== MEMBERS =====
function MembersTab() {
  const utils = trpc.useUtils();
  const { data: members } = trpc.members.list.useQuery();
  const uploadImageMutation = trpc.memberImage.upload.useMutation();
  const createMutation = trpc.members.create.useMutation({
    onSuccess: () => { utils.members.list.invalidate(); toast.success("部員を追加しました"); setOpen(false); resetForm(); },
    onError: () => toast.error("追加に失敗しました"),
  });
  const deleteMutation = trpc.members.delete.useMutation({
    onSuccess: () => { utils.members.list.invalidate(); toast.success("削除しました"); },
    onError: () => toast.error("削除に失敗しました"),
  });

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", grade: "1" as const, role: "", specialty: "", comment: "", imageUrl: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const resetForm = () => { setForm({ name: "", grade: "1", role: "", specialty: "", comment: "", imageUrl: "" }); setImageFile(null); };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setUploading(true);
    try {
      const base64 = await fileToBase64(file);
      const result = await uploadImageMutation.mutateAsync({ imageBase64: base64, mimeType: file.type, fileName: file.name });
      setForm(f => ({ ...f, imageUrl: result.url }));
    } catch { toast.error("画像のアップロードに失敗しました"); }
    finally { setUploading(false); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">部員管理</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2"><Plus size={16} />部員を追加</Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>部員を追加</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>名前</Label>
                  <Input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="山田 太郎" />
                </div>
                <div className="space-y-1.5">
                  <Label>学年</Label>
                  <Select value={form.grade} onValueChange={v => setForm({...form, grade: v as typeof form.grade})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1回生</SelectItem>
                      <SelectItem value="2">2回生</SelectItem>
                      <SelectItem value="3">3回生</SelectItem>
                      <SelectItem value="4">4回生</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>役職（任意）</Label>
                  <Input value={form.role} onChange={e => setForm({...form, role: e.target.value})} placeholder="主将・副将など" />
                </div>
                <div className="space-y-1.5">
                  <Label>専門種目（任意）</Label>
                  <Input value={form.specialty} onChange={e => setForm({...form, specialty: e.target.value})} placeholder="自由形・背泳ぎなど" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>一言（任意）</Label>
                <Textarea value={form.comment} onChange={e => setForm({...form, comment: e.target.value})} rows={2} placeholder="自己紹介など" />
              </div>
              <div className="space-y-1.5">
                <Label>写真（任意）</Label>
                <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm" />
                {uploading && <p className="text-xs text-muted-foreground">アップロード中...</p>}
                {form.imageUrl && <img src={form.imageUrl} alt="preview" className="w-20 h-20 object-cover rounded-lg mt-1" />}
              </div>
              <Button onClick={() => createMutation.mutate({ ...form, imageUrl: form.imageUrl || undefined })} disabled={createMutation.isPending || uploading || !form.name} className="w-full">
                {createMutation.isPending ? "追加中..." : "追加する"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="space-y-2">
        {members?.map(m => (
          <div key={m.id} className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-border">
            {m.imageUrl ? <img src={m.imageUrl} alt={m.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" /> : <div className="w-10 h-10 rounded-full bg-muted flex-shrink-0" />}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{m.name}</p>
              <p className="text-xs text-muted-foreground">{m.grade}回生{m.role ? ` · ${m.role}` : ""}{m.specialty ? ` · ${m.specialty}` : ""}</p>
            </div>
            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive h-8 w-8" onClick={() => { if(confirm("削除しますか？")) deleteMutation.mutate({id: m.id}); }}>
              <Trash2 size={15} />
            </Button>
          </div>
        ))}
        {(!members || members.length === 0) && <p className="text-sm text-muted-foreground text-center py-8">部員はいません</p>}
      </div>
    </div>
  );
}

// ===== GALLERY =====
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function GalleryTab() {
  const utils = trpc.useUtils();
  const { data: photos } = trpc.gallery.list.useQuery();
  const uploadMutation = trpc.gallery.upload.useMutation({
    onSuccess: () => { utils.gallery.list.invalidate(); toast.success("写真をアップロードしました"); setOpen(false); resetForm(); },
    onError: () => toast.error("アップロードに失敗しました"),
  });
  const deleteMutation = trpc.gallery.delete.useMutation({
    onSuccess: () => { utils.gallery.list.invalidate(); toast.success("削除しました"); },
    onError: () => toast.error("削除に失敗しました"),
  });

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", category: "event" as const });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const resetForm = () => { setForm({ title: "", description: "", category: "event" }); setImageFile(null); };

  const handleUpload = async () => {
    if (!imageFile) { toast.error("写真を選択してください"); return; }
    const base64 = await fileToBase64(imageFile);
    uploadMutation.mutate({ ...form, imageBase64: base64, mimeType: imageFile.type, fileName: imageFile.name });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">ギャラリー管理</h2>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2"><Plus size={16} />写真を追加</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>写真をアップロード</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>写真を選択 <span className="text-destructive">*</span></Label>
                <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files?.[0] ?? null)} className="text-sm w-full" />
              </div>
              <div className="space-y-1.5">
                <Label>タイトル（任意）</Label>
                <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="写真のタイトル" />
              </div>
              <div className="space-y-1.5">
                <Label>カテゴリ</Label>
                <Select value={form.category} onValueChange={v => setForm({...form, category: v as typeof form.category})}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="competition">大会</SelectItem>
                    <SelectItem value="event">イベント</SelectItem>
                    <SelectItem value="practice">練習</SelectItem>
                    <SelectItem value="other">その他</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>説明（任意）</Label>
                <Textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows={2} />
              </div>
              <Button onClick={handleUpload} disabled={uploadMutation.isPending || !imageFile} className="w-full">
                {uploadMutation.isPending ? "アップロード中..." : "アップロード"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {photos?.map(p => (
          <div key={p.id} className="relative group aspect-square rounded-lg overflow-hidden">
            <img src={p.imageUrl} alt={p.title ?? ""} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center">
              <Button variant="ghost" size="icon" className="text-white opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 hover:bg-destructive/80" onClick={() => { if(confirm("削除しますか？")) deleteMutation.mutate({id: p.id}); }}>
                <Trash2 size={16} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      {(!photos || photos.length === 0) && <p className="text-sm text-muted-foreground text-center py-8">写真はありません</p>}
    </div>
  );
}

// ===== WELCOME EVENTS =====
function WelcomeTab() {
  const utils = trpc.useUtils();
  const { data: events } = trpc.welcomeEvents.list.useQuery();
  const { data: faqs } = trpc.welcomeFaqs.list.useQuery();
  const createEventMutation = trpc.welcomeEvents.create.useMutation({
    onSuccess: () => { utils.welcomeEvents.list.invalidate(); toast.success("イベントを追加しました"); setEventOpen(false); resetEventForm(); },
    onError: () => toast.error("追加に失敗しました"),
  });
  const deleteEventMutation = trpc.welcomeEvents.delete.useMutation({
    onSuccess: () => { utils.welcomeEvents.list.invalidate(); toast.success("削除しました"); },
  });
  const createFaqMutation = trpc.welcomeFaqs.create.useMutation({
    onSuccess: () => { utils.welcomeFaqs.list.invalidate(); toast.success("FAQを追加しました"); setFaqOpen(false); resetFaqForm(); },
    onError: () => toast.error("追加に失敗しました"),
  });
  const deleteFaqMutation = trpc.welcomeFaqs.delete.useMutation({
    onSuccess: () => { utils.welcomeFaqs.list.invalidate(); toast.success("削除しました"); },
  });

  const [eventOpen, setEventOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [eventForm, setEventForm] = useState({ title: "", description: "", eventDate: "", location: "" });
  const [faqForm, setFaqForm] = useState({ question: "", answer: "" });
  const resetEventForm = () => setEventForm({ title: "", description: "", eventDate: "", location: "" });
  const resetFaqForm = () => setFaqForm({ question: "", answer: "" });

  return (
    <div className="space-y-10">
      {/* Events */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base font-semibold">新歓イベント</h2>
          <Dialog open={eventOpen} onOpenChange={setEventOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline" className="gap-1.5"><Plus size={14} />追加</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>イベントを追加</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="space-y-1.5"><Label>タイトル</Label><Input value={eventForm.title} onChange={e => setEventForm({...eventForm, title: e.target.value})} /></div>
                <div className="space-y-1.5"><Label>日時</Label><Input type="datetime-local" value={eventForm.eventDate} onChange={e => setEventForm({...eventForm, eventDate: e.target.value})} /></div>
                <div className="space-y-1.5"><Label>場所（任意）</Label><Input value={eventForm.location} onChange={e => setEventForm({...eventForm, location: e.target.value})} /></div>
                <div className="space-y-1.5"><Label>説明（任意）</Label><Textarea value={eventForm.description} onChange={e => setEventForm({...eventForm, description: e.target.value})} rows={2} /></div>
                <Button onClick={() => createEventMutation.mutate(eventForm)} disabled={createEventMutation.isPending || !eventForm.title || !eventForm.eventDate} className="w-full">追加する</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="space-y-2">
          {events?.map(e => (
            <div key={e.id} className="flex items-center gap-3 bg-white rounded-lg px-4 py-3 border border-border">
              <Calendar size={16} className="text-gold flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{e.title}</p>
                <p className="text-xs text-muted-foreground">{new Date(e.eventDate).toLocaleDateString("ja-JP")}{e.location ? ` · ${e.location}` : ""}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={() => { if(confirm("削除しますか？")) deleteEventMutation.mutate({id: e.id}); }}><Trash2 size={15} /></Button>
            </div>
          ))}
          {(!events || events.length === 0) && <p className="text-sm text-muted-foreground text-center py-4">イベントはありません</p>}
        </div>
      </div>

      {/* FAQs */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base font-semibold">よくある質問（FAQ）</h2>
          <Dialog open={faqOpen} onOpenChange={setFaqOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline" className="gap-1.5"><Plus size={14} />追加</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>FAQを追加</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="space-y-1.5"><Label>質問</Label><Input value={faqForm.question} onChange={e => setFaqForm({...faqForm, question: e.target.value})} /></div>
                <div className="space-y-1.5"><Label>回答</Label><Textarea value={faqForm.answer} onChange={e => setFaqForm({...faqForm, answer: e.target.value})} rows={3} /></div>
                <Button onClick={() => createFaqMutation.mutate(faqForm)} disabled={createFaqMutation.isPending || !faqForm.question || !faqForm.answer} className="w-full">追加する</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <div className="space-y-2">
          {faqs?.map(f => (
            <div key={f.id} className="flex items-start gap-3 bg-white rounded-lg px-4 py-3 border border-border">
              <HelpCircle size={16} className="text-gold flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{f.question}</p>
                <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{f.answer}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-destructive h-8 w-8 flex-shrink-0" onClick={() => { if(confirm("削除しますか？")) deleteFaqMutation.mutate({id: f.id}); }}><Trash2 size={15} /></Button>
            </div>
          ))}
          {(!faqs || faqs.length === 0) && <p className="text-sm text-muted-foreground text-center py-4">FAQはありません</p>}
        </div>
      </div>
    </div>
  );
}

// ===== CONTACTS =====
function ContactsTab() {
  const utils = trpc.useUtils();
  const { data: contacts } = trpc.contacts.list.useQuery();
  const markReadMutation = trpc.contacts.markRead.useMutation({
    onSuccess: () => utils.contacts.list.invalidate(),
  });

  return (
    <div>
      <h2 className="text-lg font-semibold mb-6">お問い合わせ一覧</h2>
      <div className="space-y-3">
        {contacts?.map(c => (
          <div key={c.id} className={`rounded-xl border p-4 ${c.isRead ? "bg-white border-border" : "bg-blue-50 border-blue-200"}`}>
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <p className="text-sm font-semibold">{c.subject}</p>
                <p className="text-xs text-muted-foreground">{c.name} &lt;{c.email}&gt; · {new Date(c.createdAt).toLocaleDateString("ja-JP")}</p>
              </div>
              {!c.isRead && (
                <Button size="sm" variant="outline" className="text-xs gap-1 flex-shrink-0" onClick={() => markReadMutation.mutate({id: c.id})}>
                  <CheckCircle size={13} />既読
                </Button>
              )}
            </div>
            <p className="text-sm text-foreground/80 whitespace-pre-wrap">{c.message}</p>
          </div>
        ))}
        {(!contacts || contacts.length === 0) && <p className="text-sm text-muted-foreground text-center py-8">お問い合わせはありません</p>}
      </div>
    </div>
  );
}

// ===== MAIN ADMIN =====
const tabs = [
  { id: "notices", label: "お知らせ", icon: Bell },
  { id: "members", label: "部員管理", icon: Users },
  { id: "gallery", label: "ギャラリー", icon: Image },
  { id: "welcome", label: "新歓管理", icon: Calendar },
  { id: "contacts", label: "お問い合わせ", icon: Mail },
];

export default function Admin() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("notices");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Users size={28} className="text-primary" />
          </div>
          <h1 className="font-serif-display text-2xl font-semibold mb-2">管理画面</h1>
          <p className="text-muted-foreground text-sm mb-6">
            管理画面にアクセスするには、幹部アカウントでログインしてください。
          </p>
          <a
            href={getLoginUrl()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            ログインする
          </a>
        </div>
      </div>
    );
  }

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center max-w-sm">
          <h1 className="font-serif-display text-2xl font-semibold mb-2">アクセス権限がありません</h1>
          <p className="text-muted-foreground text-sm mb-6">
            このページは管理者（幹部）専用です。<br />
            アカウントの権限付与については担当者にお問い合わせください。
          </p>
          <Button variant="outline" onClick={() => window.location.href = "/"}>トップページへ</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-sidebar text-sidebar-foreground flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}>
        <div className="p-5 border-b border-sidebar-border">
          <div className="font-serif-display text-lg font-semibold tracking-wider">KUST 管理画面</div>
          <div className="text-xs text-sidebar-foreground/50 mt-0.5">金沢大学水泳部</div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <tab.icon size={17} />
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <div className="px-3 py-2 text-xs text-sidebar-foreground/50 mb-1">{user.name}</div>
          <button
            onClick={() => logout()}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
          >
            <LogOut size={17} />
            ログアウト
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-border px-4 py-3 flex items-center gap-3 lg:px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-1.5 rounded hover:bg-muted transition-colors"
          >
            <Menu size={20} />
          </button>
          <h1 className="text-base font-semibold flex-1">
            {tabs.find(t => t.id === activeTab)?.label}
          </h1>
          <a href="/" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            ← サイトへ戻る
          </a>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <div className="max-w-4xl mx-auto">
            {activeTab === "notices" && <NoticesTab />}
            {activeTab === "members" && <MembersTab />}
            {activeTab === "gallery" && <GalleryTab />}
            {activeTab === "welcome" && <WelcomeTab />}
            {activeTab === "contacts" && <ContactsTab />}
          </div>
        </main>
      </div>
    </div>
  );
}
