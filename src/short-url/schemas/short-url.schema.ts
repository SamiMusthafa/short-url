import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export class VisitHistory {
  @Prop({ required: true })
  createdAt: Date;
}

@Schema({ timestamps: true })
export class ShortUrl {
  id: string;

  @Prop({ required: true })
  url: string;

  @Prop({ required: true, unique: true })
  shortId: string;

  @Prop({ required: true })
  createdAt: Date;

  @Prop({ required: true })
  updatedAt: Date;

  @Prop({ default: 0 })
  visitCount: number;

  @Prop({ type: [VisitHistory], default: [] })
  visitHistory: VisitHistory[];
}

export const ShortUrlSchema = SchemaFactory.createForClass(ShortUrl);
