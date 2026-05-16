
## 2026-05-15 - Extracted static layout attributes out of React render loop
**Learning:** Found an instance in `BottomTabBar` where an object (`walkthroughAttr`) mapping tab attributes was recreated on *every render* for *every item* in a `.map()` loop, adding unnecessary object allocations.
**Action:** Always move static, non-dynamic mappings and configuration objects out of component render scopes or `.map()` callbacks to module-level scope to save memory and GC pressure.
