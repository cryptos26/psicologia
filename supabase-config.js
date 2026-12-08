// =========================================================================
// CONFIGURACIÓN DE SUPABASE - CONSULTORIO LICDA. DORADI BETSABÉ LOVOS
// =========================================================================
// 1. Crea tu proyecto gratuito en https://supabase.com
// 2. Ve a: Project Settings -> API
// 3. Pega aquí tu "Project URL" y tu clave pública "anon / public"
//    (Es seguro poner la clave "anon" aquí porque las tablas están protegidas
//    con Row Level Security - RLS - y solo la Licenciada con su usuario y
//    contraseña puede leer expedientes).
// =========================================================================

window.SUPABASE_CONFIG = {
    url: 'https://hhfbimfkvntibxkictvc.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhoZmJpbWZrdm50aWJ4a2ljdHZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2OTE3MTYsImV4cCI6MjExMjI2NzcxNn0.JO3XQWvFV0Nw4YFjiJjptjb3BJR3bakem9JGJhL1s-s',
    // Opcional: pega aquí el enlace de tu sala gratuita de Whereby (ej. 'https://tu-nombre.whereby.com/consultorio')
    // para usarlo como sala HD incrustada adicional dentro de sala.html
    wherebyRoomUrl: ''
};

window.esSupabaseConfigurado = function () {
    const cfg = window.SUPABASE_CONFIG;
    return Boolean(
        cfg &&
        cfg.url &&
        cfg.anonKey &&
        cfg.url.startsWith('https://') &&
        !cfg.url.includes('TU_SUPABASE') &&
        !cfg.anonKey.includes('TU_SUPABASE')
    );
};
