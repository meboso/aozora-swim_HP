import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// =============================================
// 型定義
// =============================================

export type NoticeCategory = 'general' | 'event' | 'result' | 'welcome';
export type MemberGrade = '1' | '2' | '3' | '4';
export type GalleryCategory = 'competition' | 'event' | 'practice' | 'other';

export interface Notice {
  id: number;
  title: string;
  content: string;
  category: NoticeCategory;
  is_pinned: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
}

export interface Member {
  id: number;
  name: string;
  grade: MemberGrade;
  role: string | null;
  specialty: string | null;
  comment: string | null;
  image_url: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface GalleryItem {
  id: number;
  title: string | null;
  description: string | null;
  image_url: string;
  file_key: string;
  category: GalleryCategory;
  taken_at: string | null;
  created_at: string;
  updated_at: string;
}

export type ContactMessage = Contact;

export interface Contact {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Schedule {
  id: number;
  day_of_week: number;
  start_time: string;
  end_time: string;
  location: string;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface WelcomeFaq {
  id: number;
  question: string;
  answer: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Admin {
  id: number;
  user_id: string;
  email: string;
  name: string | null;
  created_at: string;
}

// =============================================
// DB操作ヘルパー
// =============================================

// お知らせ
export const noticesApi = {
  getAll: () => supabase.from('notices').select('*').order('is_pinned', { ascending: false }).order('published_at', { ascending: false }),
  getById: (id: number) => supabase.from('notices').select('*').eq('id', id).single(),
  create: (data: Omit<Notice, 'id' | 'created_at' | 'updated_at'>) => supabase.from('notices').insert(data).select().single(),
  update: (id: number, data: Partial<Notice>) => supabase.from('notices').update({ ...data, updated_at: new Date().toISOString() }).eq('id', id).select().single(),
  delete: (id: number) => supabase.from('notices').delete().eq('id', id),
};

// 部員
export const membersApi = {
  getAll: () => supabase.from('members').select('*').order('grade').order('sort_order'),
  getById: (id: number) => supabase.from('members').select('*').eq('id', id).single(),
  create: (data: Omit<Member, 'id' | 'created_at' | 'updated_at'>) => supabase.from('members').insert(data).select().single(),
  update: (id: number, data: Partial<Member>) => supabase.from('members').update({ ...data, updated_at: new Date().toISOString() }).eq('id', id).select().single(),
  delete: (id: number) => supabase.from('members').delete().eq('id', id),
};

// ギャラリー
export const galleryApi = {
  getAll: (category?: GalleryCategory) => {
    let query = supabase.from('gallery').select('*').order('created_at', { ascending: false });
    if (category) query = query.eq('category', category);
    return query;
  },
  getById: (id: number) => supabase.from('gallery').select('*').eq('id', id).single(),
  create: (data: Omit<GalleryItem, 'id' | 'created_at' | 'updated_at'>) => supabase.from('gallery').insert({ ...data, file_key: data.image_url }).select().single(),
  delete: (id: number) => supabase.from('gallery').delete().eq('id', id),
};

// お問い合わせ
export const contactsApi = {
  getAll: () => supabase.from('contacts').select('*').order('created_at', { ascending: false }),
  create: (data: Omit<Contact, 'id' | 'is_read' | 'created_at'>) => supabase.from('contacts').insert(data).select().single(),
  markAsRead: (id: number) => supabase.from('contacts').update({ is_read: true }).eq('id', id),
  markRead: (id: number) => supabase.from('contacts').update({ is_read: true }).eq('id', id),
  delete: (id: number) => supabase.from('contacts').delete().eq('id', id),
};

// スケジュール
export const schedulesApi = {
  getAll: () => supabase.from('schedules').select('*').eq('is_active', true).order('day_of_week'),
  update: (id: number, data: Partial<Schedule>) => supabase.from('schedules').update({ ...data, updated_at: new Date().toISOString() }).eq('id', id).select().single(),
};

// 新歓FAQ
export const faqsApi = {
  getAll: () => supabase.from('welcome_faqs').select('*').eq('is_active', true).order('sort_order'),
  create: (data: Omit<WelcomeFaq, 'id' | 'created_at' | 'updated_at'>) => supabase.from('welcome_faqs').insert(data).select().single(),
  update: (id: number, data: Partial<WelcomeFaq>) => supabase.from('welcome_faqs').update({ ...data, updated_at: new Date().toISOString() }).eq('id', id).select().single(),
  delete: (id: number) => supabase.from('welcome_faqs').delete().eq('id', id),
};

// 管理者
export const adminsApi = {
  checkIsAdmin: async (userId: string) => {
    const { data } = await supabase.from('admins').select('id').eq('user_id', userId).single();
    return !!data;
  },
  getAll: () => supabase.from('admins').select('*'),
  add: (email: string, name: string, userId: string) => supabase.from('admins').insert({ email, name, user_id: userId }).select().single(),
  remove: (id: number) => supabase.from('admins').delete().eq('id', id),
};

// Supabase Auth
export const authApi = {
  signIn: (email: string, password: string) => supabase.auth.signInWithPassword({ email, password }),
  signOut: () => supabase.auth.signOut(),
  getSession: () => supabase.auth.getSession(),
  onAuthStateChange: (callback: Parameters<typeof supabase.auth.onAuthStateChange>[0]) => supabase.auth.onAuthStateChange(callback),
};
