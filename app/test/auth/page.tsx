'use client';
import { signInWithGoogle, signOut } from '@/app/supabase/auth/auth'
import { Button } from '@/components/ui/button'

import React from 'react'

const page = () => {
  return (
  
<>
<Button onClick={async()=>{
    await signInWithGoogle()

   }}>LogIN with google</Button>

<Button onClick={async()=>{
    await signOut()

   }}>log Out</Button>
</>
  )
}

export default page