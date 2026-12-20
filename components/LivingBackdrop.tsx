import {forwardRef,useImperativeHandle} from 'react';
import {GlassReflection} from './Glass';
import type {BackdropTouch} from '../lib/backdrop-touch';

// Static highlights keep scrolling independent of the pointer effect on web.
export const LivingBackdrop=forwardRef<BackdropTouch>(function LivingBackdrop(_,ref){
 useImperativeHandle(ref,()=>({move(){},end(){}}),[]);
 return <GlassReflection radius={0} />;
});
