import {createContext} from "react";
import {navItems} from "./constants.ts";
import type {SWcontextValue} from "./types";

export const SWContext = createContext<SWcontextValue>({
    page: navItems[0],
    changePage:(page:string) => console.log(page)
});