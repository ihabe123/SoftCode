'use client'

import {createContext} from "react";

interface Props {
    title: string | undefined,
    publicUrl: string | undefined,

}

export const CompanyContext = createContext<Props>({title: undefined, publicUrl: undefined,})