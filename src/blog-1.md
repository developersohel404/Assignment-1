<!-- any -->

any কে type safety hole বলা হয়, কারণ এটি TypeScript-এর type checking পুরোপুরি bypass করে দেয়। ফলে ভুল টাইপের কোডও compile হয়ে যায় এবং পরে runtime error হওয়ার সম্ভাবনা থাকে।

<!-- unknown -->

unknown তুলনামূলকভাবে safer, কারণ এটি ব্যবহার করার আগে অবশ্যই type check করতে হয়। তাই data কী ধরনের তা নিশ্চিত না হয়ে সরাসরি ব্যবহার করা যায় না, ফলে ভুল হওয়ার ঝুঁকি কমে যায়।

<!-- Type narrowing -->

<!-- Type narrowing -->

Type narrowing হলো এমন একটি process, যেখানে unknown বা বড় type-কে বিভিন্ন condition যেমন typeof, instanceof ইত্যাদি ব্যবহার করে নির্দিষ্ট type-এ রূপান্তর করা হয়, যাতে সেটি নিরাপদভাবে ব্যবহার করা যায়।

<!-- উদাহরণ: -->

<!-- any -->

let value: any = "Hello";

value.toUpperCase();

value = 10;

value.toUpperCase(); // runtime error হবে

<!-- unknown -->

let value: unknown = "Hello";

value.toUpperCase(); সরাসরি ব্যবহার করা যাবে না
