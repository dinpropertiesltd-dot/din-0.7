
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://guboreqbnparrhhcrqbp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1Ym9yZXFibnBhcnJoaGNycWJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY5OTUzMDEsImV4cCI6MjA4MjU3MTMwMX0.Ppo_g_n8pp0r9jsUSp9xBaRRn0XeyTDvUNkM6MNnHxM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const normalizeCNIC = (cnic) => cnic.replace(/[^0-9]/g, '');

const mapToUI = (f) => ({
  fileNo: f.file_no,
  currencyNo: f.currency_no || '-',
  plotSize: f.plot_size || '-',
  plotValue: Number(f.plot_value) || 0,
  balance: Number(f.balance) || 0,
  receivable: Number(f.receivable) || 0,
  totalReceivable: Number(f.total_receivable) || 0,
  paymentReceived: Number(f.payment_received) || 0,
  surcharge: Number(f.surcharge) || 0,
  overdue: Number(f.overdue) || 0,
  ownerName: f.owner_name || '-',
  ownerCNIC: f.owner_cnic || '-',
  fatherName: f.father_name || '-',
  cellNo: f.cell_no || '-',
  regDate: f.reg_date || '-',
  address: f.address || '-',
  plotNo: f.plot_no || '-',
  block: f.block || '-',
  park: f.park || '-',
  corner: f.corner || '-',
  mainBoulevard: f.main_boulevard || '-',
  transactions: Array.isArray(f.transactions) ? f.transactions : []
});

const mapToDB = (f) => ({
  file_no: f.fileNo,
  owner_cnic: f.ownerCNIC,
  owner_cnic_normalized: normalizeCNIC(f.ownerCNIC),
  owner_name: f.ownerName,
  plot_size: f.plotSize,
  plot_value: f.plotValue,
  balance: f.balance,
  receivable: f.receivable,
  total_receivable: f.totalReceivable || f.plotValue,
  payment_received: f.paymentReceived,
  reg_date: f.regDate,
  father_name: f.fatherName,
  cell_no: f.cellNo,
  address: f.address,
  plot_no: f.plotNo,
  block: f.block,
  park: f.park,
  corner: f.corner,
  main_boulevard: f.mainBoulevard,
  currency_no: f.currencyNo,
  surcharge: f.surcharge || 0,
  overdue: f.overdue || 0,
  transactions: f.transactions || []
});

export const authProvider = {
  signUp: async (email, password, metadata) => {
    return await supabase.auth.signUp({ email, password, options: { data: metadata } });
  },
  signIn: async (email, password) => {
    return await supabase.auth.signInWithPassword({ email, password });
  },
  sendLoginChallenge: async (email) => {
    return await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
  },
  resetPasswordForEmail: async (email) => {
    return await supabase.auth.resetPasswordForEmail(email);
  },
  verifyResetOTP: async (email, token) => {
    return await supabase.auth.verifyOtp({ email, token, type: 'recovery' });
  },
  updatePassword: async (password) => {
    return await supabase.auth.updateUser({ password });
  },
  verifyOTP: async (email, token, type = 'email') => {
    return await supabase.auth.verifyOtp({ email, token, type });
  },
  upsertProfile: async (profile) => {
    if (profile.cnic) profile.cnic_normalized = normalizeCNIC(profile.cnic);
    return await supabase.from('profiles').upsert(profile, { onConflict: 'id' });
  },
  getProfile: async (id) => {
    return await supabase.from('profiles').select('*').eq('id', id).single();
  },
  checkIdentityExists: async (cnic, email) => {
    const norm = normalizeCNIC(cnic);
    return await supabase.from('profiles').select('email, cnic, cnic_normalized').or(`cnic_normalized.eq.${norm},email.eq.${email.toLowerCase()}`).maybeSingle();
  },
  checkCnicExists: async (cnic) => {
    const norm = normalizeCNIC(cnic);
    return await supabase.from('profiles').select('email').eq('cnic_normalized', norm).maybeSingle();
  },
  fetchUserFiles: async (cnic) => {
    const norm = normalizeCNIC(cnic);
    const { data: files, error } = await supabase.from('property_files').select('*').eq('owner_cnic_normalized', norm);
    if (error || !files) return { data: [], error };
    return { data: files.map(mapToUI), error: null };
  },
  fetchAllFiles: async () => {
    const { data, error } = await supabase.from('property_files').select('*');
    if (error || !data) return { data: [], error };
    return { data: data.map(mapToUI), error: null };
  },
  bulkSyncToCloud: async (files) => {
    const dbFiles = files.map(mapToDB);
    const BATCH_SIZE = 50;
    try {
      for (let i = 0; i < dbFiles.length; i += BATCH_SIZE) {
        const batch = dbFiles.slice(i, i + BATCH_SIZE);
        const { error } = await supabase.from('property_files').upsert(batch, { onConflict: 'file_no' });
        if (error) return { success: false, error: error.message };
      }
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  },
  updateLastNotified: async (fileNo, timestamp) => {
    try {
      return await supabase.from('property_files').update({ last_notified: timestamp }).eq('file_no', fileNo);
    } catch (e) {
      return { error: e };
    }
  },
  signOut: async () => { await supabase.auth.signOut(); },
  getSession: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  }
};
