#include "../driver.h"

void	*ft_print_memory(void *addr, unsigned int size);

/* Prints the bytes of each argument (with its final NUL), or a sample text. */
int	main(int argc, char **argv)
{
	static char	sample[] = "Bonjour les aminches\t\n\tc  est fou\ttout\tce qu on peut faire avec\t\n\tprint_memory\n\n\n\tlol.lol\n ";
	void		*r;

	if (argc > 1)
	{
		for (int i = 1; i < argc; i++)
		{
			r = ft_print_memory(argv[i], strlen(argv[i]) + 1);
			if (r != argv[i])
				printf("(does not return addr)\n");
		}
		return (0);
	}
	r = ft_print_memory(sample, sizeof(sample));
	if (r != sample)
		printf("(does not return addr)\n");
	ft_print_memory(sample, 0);
	return (0);
}
