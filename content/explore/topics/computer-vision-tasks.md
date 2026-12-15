# plain
Show a computer a photo of a park and you can ask very different questions. Is there a dog? Where is it? Which exact pixels are dog? Where are its legs? Is it the same dog as a second ago?

Each question is its own task, with its own kind of answer. A label. A box. An outline. A set of points. A path through time. Knowing which one you need saves a lot of work, because the more exact the answer, the more expensive it is to teach.

Counting the cars in a car park needs boxes. Measuring a tumour needs an exact outline. Sorting photos into "indoors" and "outdoors" needs only a label.

A newer kind of model lets you skip some of the teaching. You click on something, or name it, and it draws the outline.
# how
| Task | Answer | Well-known methods |
|---|---|---|
| **Classification** | One label per image | ResNet, ViT, ConvNeXt |
| **Detection** | A box and a label for each object | Faster R-CNN, YOLO, DETR |
| **Semantic segmentation** | A class for every pixel | U-Net, DeepLab |
| **Instance segmentation** | A mask for each object | Mask R-CNN[^1703.06870] |
| **Keypoints, pose** | Positions of joints | OpenPose, [MediaPipe](tool:mediapipe) |
| **Tracking** | The same object through video | SORT, ByteTrack |
| **Depth** | Distance for every pixel | Depth Anything |
| **Optical flow** | How each pixel moves | RAFT |
| **Text reading** | Characters and their place | See [document processing](topic:document-processing) |
| **Retrieval, re-identification** | The most similar images | CLIP, [DINOv2](model:dinov2) |

### Three ways to find objects
- **Two stages.** Propose regions, then judge each one[^1311.2524][^1506.01497]. Accurate, slower.
- **One stage.** Predict boxes over a grid in a single pass[^1506.02640]. Fast enough for video.
- **As a set.** A Transformer outputs a fixed list of objects, with no duplicates to remove[^2005.12872].

### Prompted segmentation
The Segment Anything models outline whatever you point at. Version 2 follows it through video[^2408.00714], and version 3 accepts a short phrase and finds every example of it[^2511.16719]. They are excellent for labelling data faster.

### Getting a project to work
1. Start from a pretrained model. ImageNet[^10.1109/CVPR.2009.5206848] pretraining was the first great shortcut, and self-supervised backbones are the current one.
2. Collect pictures from the *real* camera, in bad light as well.
3. **Augment:** flip, crop, change colours, hide parts, paste several images together (mosaic).
4. For medical outlines with few examples, a [U-Net](topic:cnn)[^1505.04597] is still a good start.
5. Read the failures one by one. They usually share a cause.

[OpenCV](tool:opencv) handles the basics, [Ultralytics](tool:ultralytics) trains YOLO models quickly (mind its licence), [CVAT](tool:cvat) is for labelling and [FiftyOne](tool:fiftyone) for looking at mistakes.
# maths
**Does a box count as right?** Compare prediction $A$ with truth $B$:

$$
\text{IoU}=\frac{|A\cap B|}{|A\cup B|}
$$

Two $10\times10$ boxes shifted by 2 in one direction overlap in $80$ and cover $120$ together: IoU $0.67$. That passes at 0.5 and fails at 0.75, though to the eye it looks good.

**Average precision.** Sort detections by confidence, compute precision and recall after each one, and take the area under that curve. **mAP** averages over classes. The COCO version also averages over the thresholds $0.50,0.55,\dots,0.95$, so exact boxes are rewarded.

**Duplicates.** Detectors often fire several times on one object. **Non-maximum suppression** keeps the most confident box and deletes others that overlap it by more than, say, 0.5. In a dense crowd this deletes real people too.

**Masks.** When the object is tiny, predicting "background" everywhere gives high pixel accuracy. The Dice score looks only at the overlap:

$$
\text{Dice}=\frac{2|A\cap B|}{|A|+|B|}=\frac{2\,\text{IoU}}{1+\text{IoU}}
$$

**DETR** must decide which prediction belongs to which object. It finds the pairing with the lowest total cost, the Hungarian algorithm, and trains on that. Extra predictions learn to say "nothing here".
# wrong
> A vision-language model can do all of this now.

It describes and answers questions well. For exact positions, reliable counting, video speed or a tiny device, a dedicated model is usually better and far cheaper.
