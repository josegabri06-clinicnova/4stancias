# Modelos 3D (Blender)

Los modelos de `public/models/*.glb` se generan con Blender por script (`bpy`):

```bash
pip install bpy            # Blender como módulo de Python
python3 build_models.py ./out
# comprimir (meshopt) sin perder los nombres de las piezas
npx @gltf-transform/cli meshopt out/loft.glb ../public/models/loft.glb
```

- `loft.glb` — loft completo. Cada pieza es un nodo con nombre (`floor`, `wall_back`, `kitchen`, `bed`, `sofa`, `desk`, `petbed`, `suitcase`…) que la web anima al hacer scroll (`src/pages/home/components/three/LoftScene.tsx`).
- `logo4.glb`, `key.glb`, `suitcase.glb`, `sun.glb` — objetos flotantes del hero y de las secciones.
- `preview.py` renderiza una vista previa con Cycles: `python3 preview.py out/loft.glb loft.png 11`.

Para retocarlos a mano: abre Blender, `File > Import > glTF`, edita y exporta de nuevo como GLB manteniendo los nombres de los objetos.
