import React, { useEffect } from "react";
import { router } from "expo-router";

export default function Index() {
  useEffect(() => {
    router.replace("/onboarding/welcome");
  }, []);
  return null;
}
