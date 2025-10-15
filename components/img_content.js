import React, { useEffect, useState } from 'react';
import { View, Image, Text } from 'react-native';
import { supabase } from '../lib/initSupabase';
const ImageComponent = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    async function fetchImages() {
      try {
        // Mengambil daftar file dari Supabase Storage
        const { data, error } = await supabase
          .storage
          .from('img_content')
          .list('files', {
            limit: 10, // Ganti dengan jumlah file yang ingin Anda ambil
            offset: 0,
            sortBy: { column: 'name', order: 'asc' },
          });

        if (error) {
          throw error;
        }

        // Mengatur data gambar ke state
        setImages(data);
      } catch (error) {
        console.error('Error fetching images:', error);
      }
    }

    fetchImages();
  }, []); // Dipanggil sekali saat komponen dimuat

  return (
    <View>
      <Text>List of Images:</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {images.map((image, index) => (
          <Image
            key={index}
            source={{ uri: 'https://tqreuwppvbcsmoycpekz.supabase.co/storage/v1/object/sign/img_content/399533686_18308649766137311_794790242559538414_n.jpg?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJpbWdfY29udGVudC8zOTk1MzM2ODZfMTgzMDg2NDk3NjYxMzczMTFfNzk0NzkwMjQyNTU5NTM4NDE0X24uanBnIiwiaWF0IjoxNzAwNTQyMjEzLCJleHAiOjE3MDExNDcwMTN9.o4pXwHPQltxaipgV8JtPTJWne71xsk-btuFwYyWU-uY&t=2023-11-21T04%3A49%3A45.347Z' }} // Gunakan URL dari Supabase
            style={{ width: 100, height: 100, margin: 5 }}
          />
        ))}
      </View>
    </View>
  );
};

export default ImageComponent;
