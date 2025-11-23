import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ffrnguzefggwyaeonvlo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmcm5ndXplZmdnd3lhZW9udmxvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4Njg5NDgsImV4cCI6MjA3OTQ0NDk0OH0.PpCvlhvOgxcm7jYUYS2H98ICoW2TNaHEAiBCm9fn88k'

export const supabase = createClient(supabaseUrl, supabaseKey)
