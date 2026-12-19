#include "../driver.h"

unsigned int	ft_strlcat(char *dest, char *src, unsigned int size);

/* triples: dest src size */
int	main(int argc, char **argv)
{
	INPUTS("Hello", " world", "20", "Hello", " world", "8", "Hello", " world", "5", "Hello", " world", "3", "Hello", " world", "0", "", "abc", "2");
	for (int i = 0; i + 2 < n_in; i += 3)
	{
		unsigned int	size = atoi(in[i + 2]);
		char			a[64], b[64];
		unsigned int	got;
		size_t			want;

		if (size > 60 || strlen(in[i]) > 30 || strlen(in[i + 1]) > 30)
			continue ;
		memset(a, '#', sizeof(a));
		strcpy(a, in[i]);
		memcpy(b, a, sizeof(a));
		got = ft_strlcat(a, in[i + 1], size);
		want = ref_strlcat(b, in[i + 1], size);
		show(in[i]);
		printf(" + ");
		show(in[i + 1]);
		printf(", %u -> returns %u, dest ", size, got);
		show(a);
		printf(" (%s)\n", verdict(got == want && !memcmp(a, b, sizeof(a))));
	}
	return (0);
}
