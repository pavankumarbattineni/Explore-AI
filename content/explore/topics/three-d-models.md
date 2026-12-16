# plain
You took thirty photos of a statue on holiday. A program turns them into something you can walk round, as though you were there again. From above, from behind, close up.

Not long ago you'd have needed a laser scanner or a patient modeller for that. Today a mobile phone is enough.

There are two tasks, and they're often confused. The first is **reproducing**: there are photos, and a real space is to come out of them. The second is **inventing**: there's only a sentence or a single picture, and the model makes up the rest, the back of the chair included.

With the second you should know that the back is a guess. A good one, usually. But nobody has seen it.
# how
### How can space be represented?
| Form | Idea | Good for |
|---|---|---|
| **Mesh** | Triangles with a picture stuck on | Games, film, 3D printing |
| **Point cloud** | Many points | Laser scans |
| **NeRF** | A network that gives colour and density for every place | Real scenes, realistic light[^2003.08934] |
| **Gaussian splats** | Millions of soft coloured blobs | Real scenes in real time[^2308.04079] |
| **Voxels** | Small cubes | Medicine, simulation |
| **Signed distance** | How far is it to the surface? | Smooth shapes |

### From photos to space
```steps
Photograph: 30 to 200 pictures from all round, with plenty of overlap.
Find cameras: Where did each picture come from? Classically by matching points.
Build: Adjust blobs or a network until they reproduce the photos.
Check: Compare with photos that were held back.
Use: Walk through it, measure, convert into a mesh.
```

Newer networks such as [VGGT](model:vggt) estimate cameras and depth in a single pass, within seconds and with only a few photos[^2503.11651].

### From a sentence or a picture to an object
1. Generate several consistent views of the object.
2. Calculate a shape from them, or generate it directly with [diffusion](topic:diffusion) in a compressed 3D space.
3. Add texture and material.
4. Tidy up the mesh.

[SAM 3D](model:sam-3d-objects) makes a complete object from *one* ordinary photo, even if something is standing in front of it[^2511.16624]. What was hidden is invented.

### Tools
| For | Tools |
|---|---|
| **Scenes from photos** | [Nerfstudio](tool:nerfstudio), [Gaussian Splatting](tool:gaussian-splatting) |
| **Objects from text or a picture** | [Meshy](tool:meshy), [Tripo](tool:tripo), [Hunyuan3D](tool:hunyuan3d) |
| **Whole scenes** | World Labs: [Atlas](https://docs.atlas.worldlabs.ai/). Its first product, Marble, [closes on 8 January 2027](https://docs.worldlabs.ai/) |
| **For research** | [PyTorch3D](tool:pytorch3d) |

[Luma](tool:luma) helped to make scanning by phone popular. It now concentrates on video and [closed its text-to-3D generator](https://apps.apple.com/us/app/luma-ai/id1615849914) in January 2026.

Splats can now be exchanged between programs more easily: since 2026 the common 3D format glTF has had [an official extension](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_gaussian_splatting) for them.

### What it's used for
Flats to view online, monuments, film sets, games, product pictures, training worlds for [robots](topic:robotics-vla), surgical planning, accident reconstruction.

### Limits
Reflecting, transparent and moving things are difficult. Generated meshes often have far too many triangles or holes. For manufacturing you need exact dimensions, and a pretty surface isn't enough. And scans of flats and people are personal data.
# maths
**How NeRF calculates a pixel.** Follow a ray through the space and take samples with density $\sigma_i$, colour $c_i$ and spacing $\delta_i$:

$$
C=\sum_iT_i\big(1-e^{-\sigma_i\delta_i}\big)c_i,\qquad T_i=e^{-\sum_{j<i}\sigma_j\delta_j}
$$

$T_i$ is the light that gets through as far as there.

**By hand.** Three samples with $\sigma\delta=0$ (air), $0.5$ (mist) and $2$ (wall):

| Sample | $T_i$ | Absorbs | Weight |
|---|---|---|---|
| Air | 1 | 0 | 0 |
| Mist | 1 | 0.393 | 0.393 |
| Wall | 0.607 | 0.865 | 0.524 |

The pixel takes 39% of its colour from the mist and 52% from the wall. 8% of the light passes through everything. Every step can be differentiated, so density and colour can be learned from photos alone.

**Gaussian splatting** uses the same mixing formula. But in place of a network there are blobs with a centre $\mu$ and a shape

$$
\Sigma=R\,S\,S^\top R^\top
$$

from rotation $R$ and stretching $S$. This way $\Sigma$ always remains a valid shape, however it's adjusted.

**Memory:** 3 million blobs of 59 numbers with 4 bytes are 708 MB. Compressed, people get to a tenth of that.

**Depth from two pictures.** With focal length $f$, distance between the cameras $b$ and shift $d$ in pixels: $Z=\frac{f\,b}d$. At $f=1000$, $b=0.1$ m and $d=10$: 10 m. One pixel of error makes that 9.1 or 11.1 m. Far away, small errors become large.
# wrong
> A 3D scan is exact.

It can look perfect and be several centimetres off. If you want to measure, you need a known length in the picture and a check with a tape measure.
