আমি Module 2 এর 12 নম্বর ভিডিওতে Utility Types সম্পর্কে শিখেছি এবং বুঝেছি যে Utility Types ব্যবহার করে আমরা একটি বড় interface থেকে প্রয়োজন অনুযায়ী ছোট ছোট অংশ (slice) তৈরি করতে পারি। এর ফলে একই code বারবার লিখতে হয় না, অর্থাৎ code duplication কমে যায়।

<!-- Pick-এর কাজ: -->

ধরো আমরা একটি বড় interface তৈরি করেছি। এখন সেখান থেকে শুধু দরকারি properties গুলো আলাদা করে নিতে পারি Pick ব্যবহার করে।

<!-- Omit-এর কাজ: -->

Omit ব্যবহার করে আমরা কিছু properties বাদ দিয়ে বাকি সব properties নিয়ে নিতে পারি।

<!-- উদাহরণ: -->

interface WifesFamily {
wife: string;
shali: string;
sala: string;
sosur: string;
shashuri: string;
}

<!-- pick -->

type WifeSali = Pick<WifesFamily, "wife" | "shali">;

<!-- Omi -->

type WithoutInLaws = Omit<WifesFamily, "sosur" | "shashuri" | "sala">;
