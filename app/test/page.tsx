'use client'
import { SessionContext } from '@/app/GlobalContext/sessionContext'
import { useGetCurrentUser } from '@/app/hooks/useGetUsers'
import React, { useContext } from 'react'

const page = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const {data} = useGetCurrentUser()
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const  {session}= useContext(SessionContext)
  return (
    <div>user data : {data ? data.user.aud : 'no user'} , context : {session?.access_token} </div>
  )
}

export default page