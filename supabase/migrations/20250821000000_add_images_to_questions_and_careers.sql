-- Add image_url field to questionnaire table
ALTER TABLE questionnaire 
ADD COLUMN image_url TEXT;

-- Add image_url field to careers table  
ALTER TABLE careers 
ADD COLUMN image_url TEXT;

-- Add comment for documentation
COMMENT ON COLUMN questionnaire.image_url IS 'URL to professional image representing the question category/theme';
COMMENT ON COLUMN careers.image_url IS 'URL to professional image representing the career field';
