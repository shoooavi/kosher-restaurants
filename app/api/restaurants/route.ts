import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

// POST - הוספת מסעדה חדשה
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { certifier_ids, ...restaurantData } = body

    const { data: restaurant, error } = await supabaseAdmin
      .from('restaurants')
      .insert({ ...restaurantData, status: 'approved' })
      .select()
      .single()

    if (error) return NextResponse.json({ error: error.message }, { status: 400 })

    // הוספת הכשרויות
    if (certifier_ids?.length) {
      await supabaseAdmin.from('restaurant_certifications').insert(
        certifier_ids.map((id: number) => ({
          restaurant_id: restaurant.id,
          certifier_id: id,
        }))
      )
    }

    return NextResponse.json({ restaurant }, { status: 201 })
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

// PATCH - עדכון מסעדה
export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json()
    const { id, certifier_ids, ...updates } = body

    const { error } = await supabaseAdmin
      .from('restaurants')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (error) return NextResponse.json({ error: error.message }, { status: 400 })

    // עדכון הכשרויות
    if (certifier_ids) {
      await supabaseAdmin.from('restaurant_certifications').delete().eq('restaurant_id', id)
      if (certifier_ids.length) {
        await supabaseAdmin.from('restaurant_certifications').insert(
          certifier_ids.map((cid: number) => ({ restaurant_id: id, certifier_id: cid }))
        )
      }
    }

    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

// DELETE - מחיקת מסעדה
export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json()
    const { error } = await supabaseAdmin.from('restaurants').delete().eq('id', id)
    if (error) return NextResponse.json({ error: error.message }, { status: 400 })
    return NextResponse.json({ success: true })
  } catch (e) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
