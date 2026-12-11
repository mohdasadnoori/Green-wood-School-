# Green Wood School — Smart School Management System

Includes four role pages, shared mobile UI, supplied high-resolution Green Wood School Budaun logo, Supabase starter schema, and PWA installation files.

## Phone deployment
1. Extract this ZIP. Upload every file and the `assets` folder to the root of your new GitHub repository.
2. Run `supabase.sql` in Supabase SQL Editor.
3. Edit `config.js`: enter Supabase Project URL and anon/publishable key only. Never use service_role.
4. Create a Render Static Site linked to the repository; build command blank; publish directory `.`.
5. Open `/principal.html`, `/director.html`, `/teacher.html`, `/student.html` in Android Chrome and choose Install app/Add to Home screen.

## Initial accounts
Create users in Supabase Authentication > Users. The trigger creates a pending profile. Then assign a role and activate it in SQL (replace UUID):
```sql
update public.profiles set full_name='School Principal',role='principal',status='active' where id='AUTH_USER_UUID';
update public.profiles set full_name='School Director',role='director',status='active' where id='AUTH_USER_UUID';
```
For teacher approval set role=`teacher`, status=`active`. Student account linking requires setting `students.auth_user_id` to that Auth user's UUID.

## Included baseline functionality
Role-specific sign-in entry points, common responsive dashboard, navigation, notice feed, basic record lists, principal add-record forms for selected modules, and PWA shell. The database includes students, staff profiles, classes, attendance, homework, marks, fees, notices and events.

## Important limitations
This is a starter build, not a finished production ERP. Dedicated one-tap class attendance, full teacher approval workflow, strict student-only data visibility, teacher assigned-class restrictions, complete timetable editor, fee receipt/PDF, WhatsApp alerts, push notifications, bulk import and AI teacher are not implemented yet. The SQL policies are baseline policies and must be tightened and tested with separate accounts before any real student data is entered.
