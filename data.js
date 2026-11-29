(function () {
  const sections = [
    { file: "materials/a1.js", varName: "A1_MATERIALS" },
    { file: "materials/a2.js", varName: "A2_MATERIALS" },
    { file: "materials/b1.js", varName: "B1_MATERIALS" },
    { file: "materials/b2.js", varName: "B2_MATERIALS" },
    { file: "materials/c1-c2.js", varName: "C1_C2_MATERIALS" },
    { file: "materials/icpc.js", varName: "ICPC_MATERIALS" },
    { file: "materials/exam.js", varName: "EXAM_MATERIALS" }
  ];


  const currentScript = document.currentScript;
  const baseUrl = currentScript && currentScript.src
    ? new URL(".", currentScript.src).href
    : "";

  function loadScript(filename) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = new URL(filename, baseUrl).href;
      script.onload = resolve;
      script.onerror = () => {
        console.warn("Файл не найден (пропускаем): " + filename);
        resolve();
      };
      document.head.appendChild(script);
    });
  }

  window.MATERIALS_READY = (async function () {
    for (const section of sections) {
      await loadScript(section.file);
    }

    const getMaterials = (varName) => {
      return (window[varName] && Array.isArray(window[varName])) ? window[varName] : [];
    };

    window.MATERIALS = [
      ...getMaterials("A1_MATERIALS"),
      ...getMaterials("A2_MATERIALS"),
      ...getMaterials("B1_MATERIALS"),
      ...getMaterials("B2_MATERIALS"),
      ...getMaterials("C1_C2_MATERIALS"),
      ...getMaterials("ICPC_MATERIALS"),
      ...getMaterials("EXAM_MATERIALS")
    ];

    console.log("Загрузчик: успешно собрано материалов:", window.MATERIALS.length);
    return window.MATERIALS;
  })();
})();
