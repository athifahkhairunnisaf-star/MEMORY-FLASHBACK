<<<<<<< HEAD
const supabaseUrl =
'https://gszucypcdaeoizsmpsqv.supabase.co'

const supabaseKey =
'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdzenVjeXBjZGFlb2l6c21wc3F2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MTI3OTUsImV4cCI6MjA5NTA4ODc5NX0.hHRsOrxPDTN3OgHn5UeO7MBymbSjl92Tqtlo_LV5cA4'

const supabaseClient =
window.supabase.createClient(
  supabaseUrl,
  supabaseKey
)

=======
const supabaseUrl =
'https://gszucypcdaeoizsmpsqv.supabase.co'

const supabaseKey =
'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdzenVjeXBjZGFlb2l6c21wc3F2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MTI3OTUsImV4cCI6MjA5NTA4ODc5NX0.hHRsOrxPDTN3OgHn5UeO7MBymbSjl92Tqtlo_LV5cA4'

const supabaseClient =
window.supabase.createClient(
  supabaseUrl,
  supabaseKey
)

>>>>>>> 278eef32ceb13ba923e8fd333236df8ec6ffc85b
window.db = supabaseClient