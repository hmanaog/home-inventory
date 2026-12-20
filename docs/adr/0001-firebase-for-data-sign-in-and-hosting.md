# Firebase for data, sign-in and hosting

The app stores its data in Cloud Firestore, signs people in with Google through Firebase Authentication, and is served by Firebase Hosting, all on the no-cost Spark plan. We chose it over Supabase because Supabase pauses free projects after about a week of low activity, which a holiday would trigger, and because Firestore can queue changes made offline in a store and sync them later. We accept that leaving Firebase would mean rewriting the data layer.

How Firestore resolves two people changing the same item offline is not yet verified. Test it early in the build.
