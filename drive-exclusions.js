(function () {
  const excludedIds = new Set(["14CeRdXw2YrrNWrWeqhrLWrZEcYgt9zYz","1hR-v-vcwcLLlyVx6hSDXizqEiR4ggIVN","18LwaoCHl2Riuqy1y1R6b-RivmVsYEzJi","1QV_eBcCYo7o3VsouvnoRFBRNDJoVRgqW","1dzyNNWNocT_KOesq3Po59XeT-m7SN5Et","1qAq50R5YKMnk6QRGgCsnoJYpSvDnqd04","1LBdP3ipxjf0fs0Fv-XjAwdYnqp8mz3xG","1rz3q3KtCm5LyYjIFP6jFXcWZW9Vets0z","1ISUWgmCqJSd6hggJxAxURnA7taMDrL8j","1Xr6x5fX2f8SuKRM2VKmrc-rbM0ze4l9P","15tj38_LDtfKjJO1Akle_4coTv7BYzcki","1cXxCkc7f65n6_WLjDtF_4lN7ii2kXhO7","1ooep4T-U9auplBGvwyeKmgsxMYk87RZz","1Sd3IPx6AZsXIfsLgYNl4oZ59Ju5M353b","1KCzYP6a63CejZT1kQVZanl3Aiwtr77KC","1k--bYC7TMceglmpQ9rtWiq7EDZmfB6ad","1ZcHUqq-LPCObJJIhMjS02ftVVgX2qTzz","17VNWSeOb8ecwXT-Xq-N1F5qRtq5dhzG3","152wMLwXk5O2hRbhJCN5TjQVn1Spmljy3","1YeEL0CllIb5anrCu30mTm7hOrDgJQm4H","18ZlLMB8fsRQoxAa9ckBDENC7uc-vD_JT","19KaL1piVmg6DnFcOOQw_kTXYTfvNyj8h","1uUIlWOpJ12W66eVsVV4VDgHAY9vztzXr","1lNYoq1XpXH15dQ4A29JfudvikOOY0A37","144MqIDbA57oj_DZH-qOuEcLHghgH7kL2","1DDGTzQRqa4o6E7_CXdwgI7VO0eOilJr0","1Ez0a8EX3Nwc4ZPfW_mjemZGIWs1eSv33","1WzHAVHX5EO1pVRF3gH-pxHi8CB5AhFnS","19owFNEVVFKrIPUbKGERIZ_I0godTwyHe","1OMK2zDgsbVJHf5uPNm3DTFB1pXuwVuFB","13heX9ZB0rmBk5LGtmjSEH4alcUG5M2Pa","1CHdBxqc3Qpi4IaElJtZyRE9khDjcfolk","1JoVqhrt6KXPuPQcpi0xA0CpnCzFltnTF","1fXukkhCt_bOs0dYehdYamlNTYAzQL0ak","1ItMxVc5ETPIkfPvxZZzgSnxqj6EKCC7H","14VDVBGKNyJF_4aEt39LFkiaofe8uluSZ","1kpa57okAaLcj_9Zco228QuuynOG3-QmG","1QsFOXSnglHheldjmqvmD-zI5Qj2MnKYG","1suHfJIOxHs1IKHi01W-DTFjxQmBJzogJ","1bJk9i9t8QCCHU96aQAjgrWPTvovUrhuo","1gi3XN7vPzP4-lLHWETA89uFfqylH5yyQ","1-dANOomZhId43OM301XSluVxtqY7hbcO","1vV5I3YRHskFOfT4LbDX4KgH2-DGuklUR","1ETmYgH7AqLaP4zJ_WfvOtVr1HczkVqtj","1qC33vfY33CLH3f-m7YxKWq_hmmB7Zof0","1DLszkHgajviY-5QziPadr47K3KX-kjEG","1rZEBWZdFX_pOAGwUa8FTn_IdU8yrvuUC","1UlV-biXDP0Dv8z9kEfRRvLMFzzrfW6mn","1AJiyxNCFOpLLd5gowm4GHBJSTYopCzBu","141gHPUAB2lfkQewFPfnT4tE9G9Qfsa6r","1SiqDrvWKO2BIjQvVwKNkN-WNeCX0U4RK","1fR6oNKL7STOs0eQkz_kptiXJ5ZqGPLQx","1zimrGuaff01n5JfB1Rcap0mBvJsld6eT","1ZXPQLjp_EfLqu2-7AcuSc1FMetuPDDJF","1icNhAJULhPn1JLYj68Mlj4I1bJPcFGpj","1nELgoLY2Vf1AWyLFTX5JMEVdBqeRxYNk","1an-fFaiEJD0JQOHH0FSkyrVmDDWg_3E6","1izBFfoAi0NWsI6PCcYrsHSRysFPj_dS3","1b3Gs7fuMS9vshoTfwFaF_FFYFtLaFTNE","1z7jVBYj8jaV6LXpiqVtT1PoFA3C4eJBi","1zdk-HNMtv0nOFWHbakgM5_rrKcPsizpr","1T1XLhlhIjKYe_BFe4uNMKZYA-YhFDwG9","1Yt70Qzy734B0EYpwBMS_8KbULU6m_OOz","1uStA7znHloRFmGcRtCrYwpTHxox3b9SB","1M6PLfcaYdEE4f97Ex85uEcHZGutm-wkX","1H9_kOmOWxCxvO7CZLaukFDffYUQ0cLes","1iJCF1wZwO54c-LaRPbkcgCZnraMtSGpx","1xnpA7S38oswm_HcBT6RGpkn2KV8sZgKX","1WVvIQxqVjQryaQMzLANbojTuXfo9aOkM","1IIF288sPt4zkpShZFqWTKqh7p3-Op-XZ","1E4uO2AY_Wqmzo8UNsqAy6ToUBPGgy_Lf","1YUmGGu-S0Drxo8u_Qy39rrGkniBCBO93","1SDfINiZLhplvLdodKhaoLeOmRevQoNcf","1dX5__7yjARWRbLAHRDlu9nHuAkIcGGRT","1owHwRprdnBQkjhQXI190hc2-zVPHrbf_","1Wy7cenCHcHMdNokofpyIn9DYv2jcRFIr","1gzRRmyqUpISzf0fn4SqNGFv76vG-alcU","1ZWZEvssC4x1lTHDyIJy5uTjym4axidEB"]);
  const content = window.siteContent;
  if (!content || !Array.isArray(content.books)) return;

  const before = content.books.length;
  content.books = content.books.filter((book) => {
    const id = String(book.url || "").match(/\/d\/([^/]+)/)?.[1];
    return !id || !excludedIds.has(id);
  });

  window.driveExclusionMeta = {
    phrase: "Instituto San José Obrero",
    matchedFiles: excludedIds.size,
    removedFromIndex: before - content.books.length,
    generatedAt: "2026-07-27"
  };
})();

