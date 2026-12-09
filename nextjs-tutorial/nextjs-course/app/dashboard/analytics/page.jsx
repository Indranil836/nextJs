"use client";

import {useRouter} from "next/navigation";

export default function analyticsPage() {
  const router = useRouter();
  function handelClick() {
    router.push("/new-page")
  }
  return(
    <>
    <h1>analytics page</h1>
    <button onClick={handelClick}>new-page</button>
    </>
  )
}