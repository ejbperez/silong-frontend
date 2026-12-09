import Link from "next/link";
import { HouseSimple } from "@phosphor-icons/react/dist/ssr";

export function Logo({ light = false, showTagline = false }: { light?: boolean; showTagline?: boolean }) { return <Link className={`logo ${light ? "logoLight" : ""}`} href="/" aria-label="Silong home"><span className="logoMark"><HouseSimple size={22} weight="fill" /></span><span className="logoText"><span>silong</span>{showTagline && <small>By CodeHabi</small>}</span></Link>; }
