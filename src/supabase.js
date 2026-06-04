import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kahmfsrveeqybsghdpss.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImthaG1mc3J2ZWVxeWJzZ2hkcHNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0OTIyMTYsImV4cCI6MjA5NjA2ODIxNn0.JK_o9hIJkei2M0OEOM37M05KiMtfyORAso2O-__qwx0";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);