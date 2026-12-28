// supabase.js — Veltrix Group Cloud Sync & Auth (Supabase)
// Include the Supabase CDN script before this file in your HTML:
// <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
// <script src="js/core/config.js" defer></script>

const SUPABASE_URL = 'https://evarjlcpvzhecggbncbi.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_cZw9v18zWJiDl1KKrZ4xTA_Jsfz993e';

const veltrixSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

// Maps your existing localStorage keys to Supabase table names
const VELTRIX_TABLE_MAP = {
  'veltrix-trip-logs': 'trips',
  'veltrix-fleet-registry': 'fleet',
  'veltrix-drivers-registry': 'drivers',
  'veltrix-documents-registry': 'documents',
  'veltrix-ledger': 'ledger',
  'veltrix-bank-accounts': 'bank_accounts',
  'veltrix-gps-links': 'gps_links',
  'veltrix-driver-payouts': 'driver_payouts'
};

/**
 * Auth Helper: Check active session and redirect to login.html if signed out
 */
async function requireAuth() {
  const path = window.location.pathname.toLowerCase();
  const isPublicPage =
    path.endsWith('/login.html') ||
    path.endsWith('/about.html') ||
    path.endsWith('/contact.html');

  try {
    const { data: { session } } = await veltrixSupabase.auth.getSession();

    if (session && session.user) {
      localStorage.setItem('veltrix-user-session', JSON.stringify({
        id: session.user.id,
        email: session.user.email
      }));
      return session;
    }

    if (!isPublicPage) {
      localStorage.removeItem('veltrix-user-session');
      window.location.href = 'login.html';
    }
    return null;
  } catch (err) {
    console.error('Auth session check error:', err);
    return null;
  }
}

/**
 * Auth Helper: Sign in with Email & Password
 */
async function cloudSignIn(email, password) {
  try {
    const { data, error } = await veltrixSupabase.auth.signInWithPassword({
      email: email.trim(),
      password
    });
    if (error) {
      return { success: false, error: error.message };
    }
    if (data && data.user) {
      localStorage.setItem('veltrix-user-session', JSON.stringify({
        id: data.user.id,
        email: data.user.email
      }));
    }
    return { success: true, data };
  } catch (err) {
    return { success: false, error: err.message || 'Network error' };
  }
}

/**
 * Auth Helper: Sign out and redirect to login.html
 */
async function cloudSignOut() {
  try {
    await veltrixSupabase.auth.signOut();
  } catch (err) {
    console.error('Sign out error:', err);
  }
  localStorage.removeItem('veltrix-user-session');
  window.location.href = 'login.html';
}

// Run auth guard automatically on page load
document.addEventListener('DOMContentLoaded', () => {
  requireAuth();
});

/**
 * Load all rows from a Supabase table
 * Example: const trips = await cloudLoad('trips');
 */
async function cloudLoad(tableName) {
  try {
    const { data, error } = await veltrixSupabase.from(tableName).select('*');
    if (error) {
      console.error(`Supabase load error (${tableName}):`, error.message);
      return [];
    }
    return data || [];
  } catch (err) {
    console.error(`Supabase network error (${tableName}):`, err);
    return [];
  }
}

/**
 * Save or update a record in a Supabase table
 * Example: await cloudSave('fleet', { id: 'F-1', plate: 'MH-12-AQ-9876', model: 'TATA', driver: 'Rajesh', status: 'active' });
 */
async function cloudSave(tableName, record) {
  try {
    const conflictCol = tableName === 'gps_links' ? 'plate' : 'id';
    const { data, error } = await veltrixSupabase
      .from(tableName)
      .upsert(record, { onConflict: conflictCol })
      .select();
    if (error) {
      console.error(`Supabase save error (${tableName}):`, error.message);
      return null;
    }
    return data;
  } catch (err) {
    console.error(`Supabase network error (${tableName}):`, err);
    return null;
  }
}

/**
 * Delete a record from a Supabase table
 * Example: await cloudDelete('trips', 'VLT-101');
 */
async function cloudDelete(tableName, idValue) {
  try {
    const col = tableName === 'gps_links' ? 'plate' : 'id';
    const { error } = await veltrixSupabase.from(tableName).delete().eq(col, idValue);
    if (error) {
      console.error(`Supabase delete error (${tableName}):`, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`Supabase network error (${tableName}):`, err);
    return false;
  }
}

/**
 * Upload a document or bill image (RC, Insurance, PUC, Invoice) to the 'veltrix-documents' bucket
 * Example: const path = await cloudUploadDocument(file, 'MH-12-AQ-9876');
 */
async function cloudUploadDocument(file, folder = 'general') {
  try {
    const cleanName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const filePath = `${folder}/${cleanName}`;
    const { data, error } = await veltrixSupabase.storage
      .from('veltrix-documents')
      .upload(filePath, file);
    if (error) {
      console.error('Document upload error:', error.message);
      return null;
    }
    return data.path;
  } catch (err) {
    console.error('Storage upload network error:', err);
    return null;
  }
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.error('Service Worker error:', err);
    });
  });
}