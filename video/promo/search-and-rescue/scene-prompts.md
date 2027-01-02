# Search and rescue: image prompts for Nano Banana

## Settings and order

1. Use Nano Banana 2, or [2.1](https://fuser.studio/articles/nano-banana-2-1) if your tool offers it.
2. Set **16:9** and **2K**, unless a prompt says otherwise.
3. Generate the **references** first (R1 to R9). Pick the best of each before going on.
4. For each shot, attach the references listed with it, in that order. The prompt calls them "image 1", "image 2" and so on.
5. Start a new chat for each shot, so details don't leak from one into the next. To fix a picture, stay in its chat and say what to change and what to keep: "Make the jacket plain orange. Keep everything else the same."
6. Save each result under the name given, in the `sources/` folder next to this file. JPEG or PNG are both fine.

## Check every picture

- No lettering, logos, badges, flags or crests anywhere, including jackets, helmets, cars and the helicopter.
- Hands and fingers look right.
- Trees are New Zealand mountain beech, with no pines or Northern Hemisphere forest.
- Phone screens face away from the camera. The real app screens are added separately.
- Faces and clothes match the references.
- Hec and Ricky don't resemble the actors in *Hunt for the Wilderpeople*.
- The bottom-right corner holds nothing important. The Gemini app may put a small sparkle mark there, which we would crop.

## References

**R1 `ref-hec.png`**
> Create a photorealistic reference sheet of one man on a plain light grey background, showing him full length on the left and head and shoulders on the right. He is a tall, lean New Zealander in his late 60s with a weathered face and a full grey beard. He wears a blue and black plaid hooded jacket, dark tramping trousers and worn leather boots. Soft even light. All clothing is plain and unmarked.

**R2 `ref-ricky.png`**
> Create a photorealistic reference sheet of one boy on a plain light grey background, showing him full length on the left and head and shoulders on the right. He is a stocky New Zealand boy of about 13 with short dark hair. He wears a red and black plaid hooded jacket, dark track pants and muddy boots. Soft even light. All clothing is plain and unmarked.

If it declines to draw a child, tell me and we will make the second tramper an adult.

**R3 `ref-karen.png`**
> Create a photorealistic reference sheet of one woman on a plain light grey background, full length on the left and head and shoulders on the right. She is a fit New Zealand search and rescue volunteer in her 40s with brown hair tied back. She wears a plain bright orange shell jacket, black overtrousers, tramping boots, a dark search pack and a chest pouch holding a phone. All clothing and gear is plain and unmarked.

**R4 `ref-mike.png`**
> Create a photorealistic reference sheet of one man on a plain light grey background, full length on the left and head and shoulders on the right. He is a New Zealand search and rescue volunteer in his 30s with a short dark beard and a grey beanie. He wears a plain bright orange shell jacket, black overtrousers and tramping boots. All clothing and gear is plain and unmarked.

**R5 `ref-caller.png`**
> Create a photorealistic reference sheet of one woman on a plain light grey background, full length on the left and head and shoulders on the right. She is a New Zealander in her 60s with short grey hair, wearing a dark green fleece, jeans and walking shoes. All clothing is plain and unmarked.

**R6 `ref-tramper.png`**
> Create a photorealistic reference sheet of one man on a plain light grey background, full length on the left and head and shoulders on the right. He is a New Zealand tramper in his 30s wearing a plain teal rain jacket, shorts over black thermals, boots and a large grey pack. All clothing and gear is plain and unmarked.

**R7 `ref-car.png`**
> Create a photorealistic reference photo of a ten-year-old silver right-hand-drive hatchback, three-quarter view, on a plain light grey background. Blank number plates and plain, unmarked paint.

**R8 `ref-pack.png`**
> Create a photorealistic reference photo of a small, faded olive-green canvas daypack on a plain light grey background. Plain and unmarked.

**R9 `ref-helicopter.png`**
> Create a photorealistic reference photo of a light single-engine rescue helicopter with skids, side view, on a plain light grey background. Glossy plain red paint, completely unmarked.

## Shots

**Shot 1 `shot-01.png`** (attach R7). Generate this before the other car park pictures.
> Photorealistic documentary photograph, wide shot, 35 mm lens. The silver hatchback from image 1 stands alone in a small gravel car park at the start of a walking track in the New Zealand Southern Alps. Behind it are native mountain beech forest and steep peaks with low cloud. Cold blue light just after dawn, frost on the windscreen. Quiet and empty, with only gravel, grass and native bush around the car. Muted natural colours, 16:9.

**Shot 3 `shot-03.png`** (attach R5, shot-01)
> Photorealistic documentary photograph, medium shot, 50 mm lens. The woman from image 1 stands beside the silver hatchback in the car park from image 2. She holds a phone to her ear and looks anxiously up the valley. Early morning, cold overcast light, her breath visible. Muted natural colours, 16:9.

**Shot 9 `shot-09.png`** (attach R3). Background behind the app screen.
> Photorealistic documentary photograph, medium shot, 35 mm lens. The woman from image 1 sits on the open tailgate of a plain, unmarked dark ute on a gravel road in a New Zealand mountain valley, reading her phone with the screen facing away from the camera. Her search pack is beside her. Overcast morning light, muted natural colours, 16:9. Place her on the left third of the frame and leave the right side open.

**Shot 10 `shot-10.png`** (attach R4, R5, shot-01)
> Photorealistic documentary photograph, medium close-up, 50 mm lens. In the car park from image 3, the woman from image 2 holds out her phone to show a photo to the man from image 1, who leans in and studies it. We see the back of the phone. Overcast morning light, muted natural colours, 16:9.

**Shot 11 `shot-11.png`** (no references). The drone in the air; its camera view is made separately.
> Photorealistic documentary photograph from slightly above and behind a small dark grey quadcopter drone in flight over a wide braided river in the New Zealand Southern Alps. Grey shingle, turquoise channels, mountain beech forest on both banks, heavy cloud. The drone is plain and unmarked, sharp in the foreground. Muted natural colours, 16:9.

**Shot 12 `shot-12.png`** (attach R3, R8)
> Photorealistic documentary photograph, low angle, 35 mm lens. In dense New Zealand mountain beech forest with mossy trunks and ferns, a kea, the olive-green New Zealand alpine parrot with a long curved grey beak, tugs at the open flap of the daypack from image 2 at the foot of a tree. Biscuit wrappers lie beside it. Just behind, slightly soft, the woman from image 1 kneels down to look. Dim green forest light, 16:9.

**Shot 14 `shot-14.png`** (attach R6)
> Photorealistic documentary photograph, wide shot, 35 mm lens. The tramper from image 1 has stopped on an open tussock spur above beech forest in the New Zealand Southern Alps. He has turned his head to listen, and holds a phone low in one hand with the screen facing away. Grey afternoon light, wind moving the tussock, muted colours, 16:9.

**Shot 16 `shot-16.png`** (attach R3, R1, R2, shot-12)
> Photorealistic documentary photograph, medium wide shot, 35 mm lens. In the beech forest from image 4, the woman from image 1 kneels beside the older man from image 2, who sits against a tree trunk holding his knee and looks relieved. The boy from image 3 huddles next to him, cold and tired, his hood up. A silver emergency blanket is around the boy's shoulders. Soft dim forest light, calm and hopeful mood, 16:9.

**Shot 19 `shot-19.png`** (attach R9)
> Photorealistic documentary photograph, wide shot, 70 mm lens. The red helicopter from image 1 lifts off from a small tussock clearing surrounded by beech forest in the New Zealand Southern Alps. Grass flattens in the downdraught. Dark rain cloud rolls down the valley behind it. Dramatic late afternoon light, muted colours, 16:9.

## Photos that appear inside the app

These should look like quick phone photos, not film stills. Set **4:3**.

**P1 `photo-pair.png`** (attach R1, R2, shot-01, R8)
> Casual smartphone snapshot. The older man from image 1 and the boy from image 2 stand side by side in the car park from image 3 before a walk, facing the camera, the man with a slight smile and the boy unimpressed. The older man carries no pack and the boy wears the daypack from image 4. Flat morning light, ordinary amateur framing, everything in focus.

**P2 `photo-pack.png`** (attach R8)
> Casual smartphone snapshot looking straight down at the daypack from image 1, lying open among roots and moss at the foot of a beech tree, with a torn plain foil packet of plain biscuits, a water bottle and a small plain torch spilling out. The ground is covered in the tiny, dark, oval leaves of New Zealand mountain beech. Flat forest light, everything in focus.

**P3 `photo-clearing.png`** (no references)
> Casual smartphone snapshot of a small flat tussock clearing surrounded by mountain beech forest in New Zealand, seen from its edge at standing height. No people. Overcast afternoon light, everything in focus.

## Optional motion

Nano Banana makes still pictures. I can add a slow zoom or pan to each one when I build the video. For real movement in these three, give the finished still to Google's Veo as the first frame:

| Shot | Motion prompt |
|---|---|
| 1 | The camera pushes in very slowly. Low cloud drifts across the peaks. Nothing else moves. |
| 12 | The kea tugs the pack flap twice and looks up. The woman kneels down. The camera is still. |
| 19 | The helicopter rises steadily and banks away down the valley. The tussock ripples in the downdraught. |
