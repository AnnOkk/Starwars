import {createContext} from "react";
import {navItems} from "./constants.ts";
import type { SWcontextValue} from "./types"

export const SWContext = createContext<SWcontextValue>({
    page: navItems[0],
    changePage:(page:string) => console.log(page)
});


export const aboutContext = createContext<{
    heroId:string|null;
    setHeroId:(heroId:string|null)=>void;
}>({
    heroId: null,
    setHeroId:()=>{}
})
