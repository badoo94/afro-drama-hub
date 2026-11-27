create policy "media admin read" on storage.objects for select to authenticated using (bucket_id='media' and (select public.has_role((select auth.uid()),'admin')));
create policy "media admin insert" on storage.objects for insert to authenticated with check (bucket_id='media' and (select public.has_role((select auth.uid()),'admin')));
create policy "media admin delete" on storage.objects for delete to authenticated using (bucket_id='media' and (select public.has_role((select auth.uid()),'admin')));
create index on public.vip_subscriptions(plan_id);
create index on public.referral_settings(vip_plan_id);